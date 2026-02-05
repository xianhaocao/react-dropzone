# 高级文件预览示例

这个示例展示了如何使用 react-dropzone 实现多种文件类型的预览功能，包括：

- **图片**: JPG, PNG, GIF, WebP, SVG 等
- **PDF**: 使用 iframe 或 object 标签预览
- **视频**: MP4, WebM, OGG 等
- **音频**: MP3, WAV, OGG 等
- **文本文件**: TXT, JSON, CSV, 代码文件等

## 核心概念

1. **URL.createObjectURL()**: 为文件创建临时 URL 用于预览
2. **内存管理**: 使用 `URL.revokeObjectURL()` 释放内存，避免内存泄漏
3. **文件类型检测**: 根据文件的 MIME type 或扩展名决定预览方式

## 使用方法

```jsx
import React, { useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import FilePreview from './FilePreview';

function App() {
  const [files, setFiles] = useState([]);
  
  const { getRootProps, getInputProps } = useDropzone({
    onDrop: acceptedFiles => {
      setFiles(acceptedFiles.map(file => ({
        file,
        preview: URL.createObjectURL(file)
      })));
    }
  });

  // 清理内存
  useEffect(() => {
    return () => files.forEach(f => URL.revokeObjectURL(f.preview));
  }, [files]);

  return (
    <div>
      <div {...getRootProps()}>
        <input {...getInputProps()} />
        <p>拖放文件到这里或点击选择</p>
      </div>
      {files.map(({ file, preview }) => (
        <FilePreview key={file.name} file={file} preview={preview} />
      ))}
    </div>
  );
}
```
