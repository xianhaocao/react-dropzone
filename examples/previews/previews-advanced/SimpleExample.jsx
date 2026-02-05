import React, { useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';

/**
 * 简化版文件预览示例
 * 
 * 这个示例展示了最基本的文件预览实现方式，
 * 适合快速集成到项目中。
 */
function SimpleExample() {
  const [files, setFiles] = useState([]);

  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      'image/*': [],
      'application/pdf': [],
    },
    onDrop: acceptedFiles => {
      // 为每个文件创建预览 URL
      setFiles(acceptedFiles.map(file => ({
        file,
        preview: URL.createObjectURL(file)
      })));
    }
  });

  // 组件卸载时释放内存
  useEffect(() => {
    return () => files.forEach(f => URL.revokeObjectURL(f.preview));
  }, [files]);

  // 渲染预览内容
  const renderPreview = (fileObj) => {
    const { file, preview } = fileObj;
    
    // 图片预览
    if (file.type.startsWith('image/')) {
      return (
        <img
          src={preview}
          alt={file.name}
          style={{ maxWidth: '200px', maxHeight: '200px', objectFit: 'contain' }}
          onLoad={() => URL.revokeObjectURL(preview)}
        />
      );
    }
    
    // PDF 预览
    if (file.type === 'application/pdf') {
      return (
        <iframe
          src={preview}
          title={file.name}
          style={{ width: '300px', height: '400px', border: '1px solid #ccc' }}
        />
      );
    }
    
    // 其他文件类型
    return <div>📄 {file.name}</div>;
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      {/* 拖放区域 */}
      <div
        {...getRootProps()}
        style={{
          border: '2px dashed #ccc',
          borderRadius: '8px',
          padding: '40px',
          textAlign: 'center',
          cursor: 'pointer',
          backgroundColor: '#fafafa'
        }}
      >
        <input {...getInputProps()} />
        <p>拖放图片或 PDF 文件到这里，或点击选择</p>
      </div>

      {/* 预览区域 */}
      {files.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h3>文件预览：</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
            {files.map((fileObj, index) => (
              <div
                key={index}
                style={{
                  border: '1px solid #eaeaea',
                  borderRadius: '8px',
                  padding: '10px',
                  backgroundColor: '#fff'
                }}
              >
                {renderPreview(fileObj)}
                <p style={{ marginTop: '8px', fontSize: '12px', color: '#666' }}>
                  {fileObj.file.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default SimpleExample;
