# 文件预览功能使用指南

## 概述

react-dropzone 现在支持文件预览功能，可以在上传前预览图片和 PDF 文件，以便确认上传正确的文件。

## 功能特性

- 支持图片文件预览（PNG, JPG, JPEG, GIF, WebP 等）
- 支持 PDF 文件预览
- 自动检测文件类型
- 显示文件名和文件大小
- 内存管理：自动释放预览 URL
- 响应式设计

## 导入组件

```javascript
import { FilePreview, FilePreviewList } from 'react-dropzone';
```

## 基本用法

### 单文件预览

```javascript
import React, { useState } from 'react';
import Dropzone from 'react-dropzone';
import { FilePreview } from 'react-dropzone';

function MyComponent() {
  const [file, setFile] = useState(null);

  const { getRootProps, getInputProps } = Dropzone({
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'],
      'application/pdf': ['.pdf'],
    },
    maxFiles: 1,
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        setFile(acceptedFiles[0]);
      }
    },
  });

  return (
    <div>
      <div {...getRootProps()}>
        <input {...getInputProps()} />
        <p>拖放文件到此处，或点击选择文件</p>
      </div>

      {file && <FilePreview file={file} />}
    </div>
  );
}
```

### 多文件预览

```javascript
import React, { useState } from 'react';
import Dropzone from 'react-dropzone';
import { FilePreviewList } from 'react-dropzone';

function MyComponent() {
  const [files, setFiles] = useState([]);

  const { getRootProps, getInputProps } = Dropzone({
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'],
      'application/pdf': ['.pdf'],
    },
    onDrop: (acceptedFiles) => {
      setFiles(acceptedFiles);
    },
  });

  return (
    <div>
      <div {...getRootProps()}>
        <input {...getInputProps()} />
        <p>拖放文件到此处，或点击选择文件</p>
      </div>

      {files.length > 0 && <FilePreviewList files={files} />}
    </div>
  );
}
```

## 组件 API

### FilePreview

用于预览单个文件。

**Props:**

- `file` (File): 要预览的文件对象
- `style` (object, 可选): 自定义样式对象

**示例:**

```javascript
<FilePreview 
  file={myFile} 
  style={{ maxHeight: '500px' }} 
/>
```

### FilePreviewList

用于预览多个文件，以网格布局显示。

**Props:**

- `files` (File[]): 要预览的文件数组
- `style` (object, 可选): 自定义样式对象

**示例:**

```javascript
<FilePreviewList 
  files={myFiles} 
  style={{ gap: '24px' }} 
/>
```

## 工具函数

如果需要更细粒度的控制，可以使用底层的工具函数：

```javascript
import { useFilePreview, isImageFile, isPdfFile, canPreview } from 'react-dropzone';

function MyComponent({ file }) {
  const { preview, fileType } = useFilePreview(file);

  if (!file) return null;

  return (
    <div>
      {isImageFile(fileType) && <img src={preview} alt={file.name} />}
      {isPdfFile(fileType) && <iframe src={preview} title={file.name} />}
      {!canPreview(fileType) && <div>此文件类型不支持预览</div>}
    </div>
  );
}
```

### 工具函数说明

- `useFilePreview(file)`: React Hook，返回 `{ preview, fileType }`
  - `preview`: 文件的预览 URL
  - `fileType`: 文件的 MIME 类型

- `isImageFile(fileType)`: 判断是否为图片文件

- `isPdfFile(fileType)`: 判断是否为 PDF 文件

- `canPreview(fileType)`: 判断文件是否支持预览

## 自定义样式

组件提供了默认样式，你可以通过 `style` prop 进行自定义：

```javascript
<FilePreview 
  file={file} 
  style={{
    maxWidth: '100%',
    maxHeight: '400px',
    borderRadius: '8px',
  }} 
/>
```

## 注意事项

1. **内存管理**: 组件会自动管理预览 URL 的创建和释放，无需手动处理。

2. **文件大小**: 对于大文件，预览可能会占用较多内存。建议在上传前进行文件大小限制。

3. **浏览器兼容性**: PDF 预览功能需要浏览器支持 iframe 嵌入 PDF。

4. **安全性**: 预览功能使用 `URL.createObjectURL()` 创建临时 URL，仅在当前会话有效。

## 完整示例

查看 `src/examples/PreviewExamples.js` 文件获取完整的示例代码，包括：
- 多文件上传预览
- 单文件上传预览
- 自定义样式示例

## 支持的文件类型

### 图片文件
- PNG
- JPG/JPEG
- GIF
- WebP
- 以及其他浏览器支持的图片格式

### 文档文件
- PDF

其他文件类型将显示文件图标、文件名和文件大小，但不提供预览。
