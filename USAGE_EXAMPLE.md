# 文件预览功能使用示例

## 快速开始

### 1. 完整的开箱即用组件

最简单的方式是使用 `DropzoneWithPreview` 组件，它集成了所有功能：

```jsx
import React from 'react';
import { DropzoneWithPreview } from 'react-dropzone';

function App() {
  return (
    <div style={{ padding: '20px' }}>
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
      />
    </div>
  );
}

export default App;
```

### 2. 自定义使用方式

如果您需要更多控制权，可以使用 `useFilePreviews` Hook 和 `FilePreview` 组件：

```jsx
import React from 'react';
import { useDropzone } from 'react-dropzone';
import { useFilePreviews, FilePreview } from 'react-dropzone';

function CustomDropzone() {
  const { files, previews, addFiles, removeFile } = useFilePreviews();
  
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'image/*': [],
      'application/pdf': []
    },
    onDrop: (acceptedFiles) => {
      addFiles(acceptedFiles);
    }
  });

  return (
    <div>
      {/* 拖放区域 */}
      <div
        {...getRootProps()}
        style={{
          border: '2px dashed #2196f3',
          borderRadius: '8px',
          padding: '40px',
          textAlign: 'center',
          cursor: 'pointer',
          backgroundColor: isDragActive ? '#e3f2fd' : '#fafafa'
        }}
      >
        <input {...getInputProps()} />
        <div style={{ fontSize: '32px', marginBottom: '8px' }}>
          📁
        </div>
        <div style={{ fontSize: '18px' }}>
          {isDragActive ? '松开以上传文件' : '拖放文件到这里，或点击选择文件'}
        </div>
      </div>

      {/* 预览区域 */}
      {files.length > 0 && (
        <div>
          <h3>已选择 {files.length} 个文件</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginTop: '16px' }}>
            {files.map((file) => (
              <FilePreview
                key={file.id}
                file={file}
                preview={previews.get(file.id)}
                onDelete={removeFile}
                showDelete={true}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default CustomDropzone;
```

### 3. 完全自定义的集成

如果您已经有现有的拖放区域，只需集成预览功能：

```jsx
import React from 'react';
import { useFilePreviews, FilePreview } from 'react-dropzone';

function MyExistingDropzone() {
  const { files, previews, addFiles, removeFile } = useFilePreviews();

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    addFiles(selectedFiles);
  };

  return (
    <div>
      <input
        type="file"
        accept="image/*,application/pdf"
        multiple
        onChange={handleFileChange}
      />

      {/* 预览区域 */}
      <div style={{ marginTop: '20px' }}>
        {files.map((file) => (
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
}

export default MyExistingDropzone;
```

## 配置选项

### 文件类型限制

```jsx
// 只接受图片
<DropzoneWithPreview
  accept={{
    'image/*': []
  }}
/>

// 只接受 PDF
<DropzoneWithPreview
  accept={{
    'application/pdf': []
  }}
/>

// 接受特定格式的图片
<DropzoneWithPreview
  accept={{
    'image/jpeg': ['.jpg', '.jpeg'],
    'image/png': ['.png'],
    'image/gif': ['.gif']
  }}
/>

// 接受多种类型
<DropzoneWithPreview
  accept={{
    'image/*': [],
    'application/pdf': [],
    'video/*': [],
    'audio/*': []
  }}
/>
```

### 文件数量和大小限制

```jsx
<DropzoneWithPreview
  multiple={true}           // 允许多文件上传
  maxFiles={5}             // 最多 5 个文件
  maxSize={10 * 1024 * 1024}  // 最大 10MB
  minSize={1024}           // 最小 1KB
/>
```

### 自定义样式

```jsx
<DropzoneWithPreview
  styles={{
    container: {
      maxWidth: 800,
      margin: '0 auto',
      padding: '20px'
    },
    dropzone: {
      border: '2px dashed #2196f3',
      borderRadius: 12,
      padding: 60,
      backgroundColor: '#fafafa',
      transition: 'all 0.3s'
    },
    dropzoneActive: {
      borderColor: '#4caf50',
      backgroundColor: '#e8f5e9'
    },
    dropzoneAccept: {
      borderColor: '#4caf50',
      backgroundColor: '#e8f5e9'
    },
    dropzoneReject: {
      borderColor: '#f44336',
      backgroundColor: '#ffebee'
    },
    previewsContainer: {
      marginTop: 30,
      display: 'flex',
      flexWrap: 'wrap',
      gap: 20
    }
  }}
  previewStyles={{
    container: {
      width: 180,
      height: 180,
      borderRadius: 12,
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
    }
  }}
/>
```

### 回调函数

```jsx
function MyDropzone() {
  const handleFilesAdded = (files) => {
    console.log('文件已添加:', files);
    // 可以在这里进行文件验证、准备上传等操作
  };

  const handleFilesRemoved = (files) => {
    console.log('文件已移除:', files);
    // 可以在这里更新上传队列等
  };

  return (
    <DropzoneWithPreview
      onFilesAdded={handleFilesAdded}
      onFilesRemoved={handleFilesRemoved}
    />
  );
}
```

### 禁用某些功能

```jsx
// 禁用删除按钮
<DropzoneWithPreview
  showDelete={false}
/>

// 禁用点击上传
<DropzoneWithPreview
  noClick={true}
/>

// 禁用键盘上传（SPACE/ENTER）
<DropzoneWithPreview
  noKeyboard={true}
/>

// 禁用拖拽上传
<DropzoneWithPreview
  noDrag={true}
/>

// 完全禁用
<DropzoneWithPreview
  disabled={true}
/>
```

## 支持的文件类型

| 文件类型 | 预览方式 | MIME 类型示例 |
|---------|---------|--------------|
| 图片 | 显示缩略图 | image/jpeg, image/png, image/gif 等 |
| PDF | 显示 PDF 图标 | application/pdf |
| 视频 | 显示视频播放器（带控件） | video/mp4, video/webm 等 |
| 音频 | 显示音频播放器（带控件） | audio/mpeg, audio/wav 等 |
| 其他 | 显示文件图标 | 所有其他类型 |

## 注意事项

1. **PDF 内容预览**: 当前版本只显示 PDF 图标，不渲染 PDF 内容。如需内容预览，建议集成 `react-pdf` 库。

2. **大型文件**: 对于大文件（如高清视频），建议设置合理的 `maxSize` 限制，以避免内存问题。

3. **内存管理**: 组件会自动清理预览资源，但如果您在组件外部存储了预览 URL，请记得在适当的时机调用 `URL.revokeObjectURL()`。

4. **浏览器兼容性**: 所有现代浏览器都支持这些功能。对于旧版浏览器，某些文件类型的预览可能不可用。

5. **文件类型检测**: 文件类型基于浏览器提供的 MIME 类型判断，不同浏览器和平台可能有差异。

## 常见问题

### Q: 如何在上传前验证文件？

A: 使用 `onFilesAdded` 回调函数：

```jsx
<DropzoneWithPreview
  onFilesAdded={(files) => {
    const valid = files.every(file => file.size < 5 * 1024 * 1024);
    if (!valid) {
      alert('文件大小不能超过 5MB');
      // 这里可以清理不符合要求的文件
    }
  }}
/>
```

### Q: 如何获取文件的 Base64 编码？

A: 在 `onFilesAdded` 中使用 FileReader：

```jsx
onFilesAdded={(files) => {
  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target.result;
      // 使用 base64 数据
    };
    reader.readAsDataURL(file);
  });
}}
```

### Q: 如何自定义预览样式？

A: 使用 `previewStyles` prop：

```jsx
<DropzoneWithPreview
  previewStyles={{
    container: {
      width: 200,
      height: 200,
      borderRadius: 50,
      overflow: 'hidden'
    }
  }}
/>
```

### Q: 如何在上传后清空已选择的文件？

A: 使用 `useFilePreviews` Hook 的 `clearFiles` 方法：

```jsx
const { files, addFiles, clearFiles } = useFilePreviews();

const handleUpload = async () => {
  // 上传文件逻辑
  await uploadFiles(files);
  // 上传完成后清空
  clearFiles();
};
```

## API 参考

### `useFilePreviews(initialFiles?)`

**参数：**
- `initialFiles` (可选): 初始文件数组

**返回值：**
- `files`: 已添加的文件数组
- `previews`: Map<fileId, previewData>
- `loading`: boolean
- `errors`: Map<fileId, Error>
- `addFiles(files)`: 添加文件
- `removeFile(fileId)`: 删除文件
- `clearFiles()`: 清空所有文件
- `getFileType(file)`: 获取文件类型

### `FilePreview` Props

- `file` (必需): 文件对象
- `preview`: 预览数据
- `onDelete`: 删除回调
- `loading`: 是否显示加载状态
- `error`: 错误信息
- `showDelete`: 是否显示删除按钮
- `styles`: 自定义样式

### `DropzoneWithPreview` Props

- 继承自 `useDropzone` 的所有 props
- `onFilesAdded`: 文件添加回调
- `onFilesRemoved`: 文件删除回调
- `showDelete`: 是否显示删除按钮
- `styles`: 组件样式
- `previewStyles`: 预览项样式
