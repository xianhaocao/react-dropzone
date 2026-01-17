# 文件预览功能

react-dropzone 本身不提供内置的文件预览功能，但您可以使用以下提供的组件来实现完整的文件上传前预览功能。

## 新添加的组件

### 1. `useFilePreviews` Hook

一个用于管理文件预览的 React Hook，支持多种文件类型的预览生成。

```jsx
import { useFilePreviews } from 'react-dropzone';

const MyComponent = () => {
  const { files, previews, loading, addFiles, removeFile, clearFiles } = useFilePreviews();

  return (
    // 您的组件代码
  );
};
```

**返回值：**
- `files`: 已添加的文件数组，每个文件包含唯一的 id
- `previews`: Map 对象，key 为文件 id，value 为预览数据
- `loading`: 预览生成中的加载状态
- `errors`: Map 对象，存储预览生成失败的错误信息
- `addFiles(files)`: 添加文件并生成预览
- `removeFile(fileId)`: 删除指定文件并清理预览资源
- `clearFiles()`: 清空所有文件和预览
- `getFileType(file)`: 获取文件类型（image/pdf/video/audio/other）

### 2. `FilePreview` 组件

一个用于显示文件预览的组件，根据文件类型自动选择合适的预览方式。

```jsx
import { FilePreview } from 'react-dropzone';

const MyPreview = () => (
  <FilePreview
    file={file}
    preview={preview}
    onDelete={handleDelete}
    loading={false}
    error={null}
    showDelete={true}
    styles={{}}
  />
);
```

**Props：**
- `file`: 文件对象（必需）
- `preview`: 预览数据对象
- `onDelete`: 删除回调函数
- `loading`: 是否显示加载状态
- `error`: 错误信息
- `showDelete`: 是否显示删除按钮
- `styles`: 自定义样式对象

**支持的文件类型：**
- 🖼️ 图片（image/*）: 显示图片缩略图
- 📄 PDF（application/pdf）: 显示 PDF 图标
- 🎥 视频（video/*）: 显示视频播放器
- 🎵 音频（audio/*）: 显示音频播放器
- 📎 其他文件: 显示文件附件图标

### 3. `DropzoneWithPreview` 组件

一个完整的、开箱即用的带预览功能的文件上传组件。

```jsx
import { DropzoneWithPreview } from 'react-dropzone';

const MyUploader = () => {
  const handleFilesAdded = (files) => {
    console.log('文件已添加:', files);
  };

  const handleFilesRemoved = (files) => {
    console.log('文件已移除:', files);
  };

  return (
    <DropzoneWithPreview
      accept={{
        'image/*': [],
        'application/pdf': [],
        'video/*': [],
        'audio/*': []
      }}
      multiple={true}
      maxFiles={10}
      showDelete={true}
      onFilesAdded={handleFilesAdded}
      onFilesRemoved={handleFilesRemoved}
    />
  );
};
```

**Props：**
- `accept`: 接受的文件类型（同 react-dropzone）
- `multiple`: 是否允许多文件上传
- `maxFiles`: 最大文件数量限制
- `maxSize`: 文件大小上限（字节）
- `minSize`: 文件大小下限（字节）
- `showDelete`: 是否显示删除按钮
- `onFilesAdded`: 文件添加回调
- `onFilesRemoved`: 文件删除回调
- `styles`: 自定义组件样式
- `previewStyles`: 自定义预览项样式
- `disabled`: 是否禁用
- `noClick`: 禁用点击上传
- `noKeyboard`: 禁用键盘上传
- `noDrag`: 禁用拖拽上传

## 完整示例

### 基础用法

```jsx
import React from 'react';
import { useDropzone } from 'react-dropzone';
import { useFilePreviews, FilePreview } from 'react-dropzone';

const MyDropzone = () => {
  const { files, previews, addFiles, removeFile } = useFilePreviews();

  const { getRootProps, getInputProps } = useDropzone({
    accept: { 'image/*': [], 'application/pdf': [] },
    onDrop: acceptedFiles => {
      addFiles(acceptedFiles);
    }
  });

  return (
    <div>
      <div {...getRootProps()}>
        <input {...getInputProps()} />
        <p>拖放文件到这里，或点击选择文件</p>
      </div>

      <div>
        {files.map(file => (
          <FilePreview
            key={file.id}
            file={file}
            preview={previews.get(file.id)}
            onDelete={removeFile}
          />
        ))}
      </div>
    </div>
  );
};

export default MyDropzone;
```

### 高级用法（使用 DropzoneWithPreview）

```jsx
import React from 'react';
import { DropzoneWithPreview } from 'react-dropzone';

const AdvancedUploader = () => {
  return (
    <DropzoneWithPreview
      accept={{
        'image/*': [],
        'application/pdf': [],
        'video/*': [],
        'audio/*': []
      }}
      multiple={true}
      maxFiles={5}
      maxSize={10 * 1024 * 1024} // 10MB
      showDelete={true}
      styles={{
        dropzone: {
          border: '2px dashed #2196f3',
          borderRadius: 8,
          padding: 40
        },
        dropzoneActive: {
          borderColor: '#4caf50',
          backgroundColor: '#e8f5e9'
        }
      }}
      previewStyles={{
        container: {
          width: 150,
          height: 150,
          borderRadius: 8
        }
      }}
    />
  );
};

export default AdvancedUploader;
```

## 内存管理

组件会自动管理预览资源的生命周期：
- 使用 `URL.createObjectURL()` 为文件生成预览链接
- 在文件删除或组件卸载时自动调用 `URL.revokeObjectURL()` 释放内存
- 图片预览在加载完成后也会释放临时 URL

## 浏览器兼容性

- 图片预览: 所有现代浏览器
- PDF 预览: 显示图标（不包含 PDF 内容预览）
- 视频预览: 支持 HTML5 video 的浏览器（MP4、WebM、Ogg）
- 音频预览: 支持 HTML5 audio 的浏览器（MP3、WAV、Ogg）

## 自定义样式

您可以通过 `styles` 和 `previewStyles` prop 完全自定义组件的外观：

```jsx
<DropzoneWithPreview
  styles={{
    container: {
      maxWidth: 800,
      margin: '0 auto'
    },
    dropzone: {
      border: '2px dashed #ccc',
      borderRadius: 8
    }
  }}
  previewStyles={{
    container: {
      width: 200,
      height: 200,
      boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
    }
  }}
/>
```

## 注意事项

1. **PDF 内容预览**: 当前实现只显示 PDF 图标，不包含 PDF 内容的渲染。如需显示 PDF 内容，可以集成第三方库如 `react-pdf`。

2. **大文件处理**: 对于大型视频和音频文件，预览可能会占用较多内存。建议限制文件大小或使用分片上传。

3. **文件类型检测**: 文件类型基于 MIME 类型判断，不同浏览器和平台可能有差异。

4. **CORS 限制**: 如果文件来自不同源，可能会受到 CORS 限制。

## 相关链接

- [MDN - FileReader API](https://developer.mozilla.org/en-US/docs/Web/API/FileReader)
- [MDN - URL.createObjectURL](https://developer.mozilla.org/en-US/docs/Web/API/URL/createObjectURL)
- [react-dropzone 文档](https://react-dropzone.js.org/)
