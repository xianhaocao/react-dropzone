Starting with version 7.0.0, the `{preview}` property generation on the [File](https://developer.mozilla.org/en-US/docs/Web/API/File) objects and the `{disablePreview}` property on the `<Dropzone>` have been removed.

If you need the `{preview}`, it can be easily achieved in the `onDrop()` callback:

## 基础图片预览

以下是最基本的图片预览实现：

```jsx harmony
import React, {useEffect, useState} from 'react';
import {useDropzone} from 'react-dropzone';

const thumbsContainer = {
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'wrap',
  marginTop: 16
};

const thumb = {
  display: 'inline-flex',
  borderRadius: 2,
  border: '1px solid #eaeaea',
  marginBottom: 8,
  marginRight: 8,
  width: 100,
  height: 100,
  padding: 4,
  boxSizing: 'border-box'
};

const thumbInner = {
  display: 'flex',
  minWidth: 0,
  overflow: 'hidden'
};

const img = {
  display: 'block',
  width: 'auto',
  height: '100%'
};


function Previews(props) {
  const [files, setFiles] = useState([]);
  const {getRootProps, getInputProps} = useDropzone({
    accept: {
      'image/*': []
    },
    onDrop: acceptedFiles => {
      setFiles(acceptedFiles.map(file => Object.assign(file, {
        preview: URL.createObjectURL(file)
      })));
    }
  });
  
  const thumbs = files.map(file => (
    <div style={thumb} key={file.name}>
      <div style={thumbInner}>
        <img
          src={file.preview}
          style={img}
          // Revoke data uri after image is loaded
          onLoad={() => { URL.revokeObjectURL(file.preview) }}
        />
      </div>
    </div>
  ));

  useEffect(() => {
    // Make sure to revoke the data uris to avoid memory leaks, will run on unmount
    return () => files.forEach(file => URL.revokeObjectURL(file.preview));
  }, [files]);

  return (
    <section className="container">
      <div {...getRootProps({className: 'dropzone'})}>
        <input {...getInputProps()} />
        <p>Drag 'n' drop some files here, or click to select files</p>
      </div>
      <aside style={thumbsContainer}>
        {thumbs}
      </aside>
    </section>
  );
}

<Previews />
```

## 高级多类型文件预览

如果需要支持更多文件类型的预览（PDF、视频、音频、文本等），可以使用 `previews-advanced` 目录下的组件：

### 支持的文件类型

- **图片**: JPG, PNG, GIF, WebP, SVG 等 - 使用 `<img>` 标签预览
- **PDF**: 使用 `<iframe>` 或 `<object>` 标签预览
- **视频**: MP4, WebM, OGG 等 - 使用 `<video>` 标签预览
- **音频**: MP3, WAV, OGG 等 - 使用 `<audio>` 标签预览
- **文本文件**: TXT, JSON, CSV, 代码文件等 - 使用 FileReader 读取并显示

### 使用方式

#### 1. 简单使用

```jsx
import React, { useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';

function MyComponent() {
  const [files, setFiles] = useState([]);
  
  const { getRootProps, getInputProps } = useDropzone({
    onDrop: acceptedFiles => {
      setFiles(acceptedFiles.map(file => ({
        file,
        preview: URL.createObjectURL(file)
      })));
    }
  });

  useEffect(() => {
    return () => files.forEach(f => URL.revokeObjectURL(f.preview));
  }, [files]);

  const renderPreview = (fileObj) => {
    const { file, preview } = fileObj;
    
    // 图片
    if (file.type.startsWith('image/')) {
      return <img src={preview} alt={file.name} style={{ maxWidth: '200px' }} />;
    }
    
    // PDF
    if (file.type === 'application/pdf') {
      return <iframe src={preview} style={{ width: '300px', height: '400px' }} />;
    }
    
    // 视频
    if (file.type.startsWith('video/')) {
      return <video controls src={preview} style={{ maxWidth: '300px' }} />;
    }
    
    // 音频
    if (file.type.startsWith('audio/')) {
      return <audio controls src={preview} />;
    }
    
    return <div>{file.name}</div>;
  };

  return (
    <div>
      <div {...getRootProps()}>
        <input {...getInputProps()} />
        <p>拖放文件到这里</p>
      </div>
      {files.map((fileObj, index) => (
        <div key={index}>{renderPreview(fileObj)}</div>
      ))}
    </div>
  );
}
```

#### 2. 使用预置的 FilePreview 组件

```jsx
import React, { useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import FilePreview from './previews-advanced/FilePreview';

function MyComponent() {
  const [files, setFiles] = useState([]);
  
  const { getRootProps, getInputProps } = useDropzone({
    onDrop: acceptedFiles => {
      setFiles(acceptedFiles.map(file => ({
        file,
        preview: URL.createObjectURL(file)
      })));
    }
  });

  useEffect(() => {
    return () => files.forEach(f => URL.revokeObjectURL(f.preview));
  }, [files]);

  return (
    <div>
      <div {...getRootProps()}>
        <input {...getInputProps()} />
        <p>拖放文件到这里</p>
      </div>
      {files.map(({ file, preview }, index) => (
        <FilePreview key={index} file={file} preview={preview} />
      ))}
    </div>
  );
}
```

### 核心要点

1. **创建预览 URL**: 使用 `URL.createObjectURL(file)` 为文件创建临时 URL
2. **释放内存**: 使用 `URL.revokeObjectURL(url)` 释放内存，避免内存泄漏
   - 图片加载完成后立即释放
   - 组件卸载时释放所有 URL
3. **文件类型检测**: 根据 `file.type` (MIME type) 或文件扩展名决定预览方式
