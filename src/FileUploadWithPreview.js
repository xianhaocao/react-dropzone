import React, { useCallback, useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import './FileUploadWithPreview.css';

const FileUploadWithPreview = ({ onFilesChange, maxFiles = 5, maxSize = 10 * 1024 * 1024 }) => {
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState({});

  const onDrop = useCallback((acceptedFiles) => {
    const newFiles = [...files, ...acceptedFiles].slice(0, maxFiles);
    setFiles(newFiles);
    
    // Generate previews for new files
    const newPreviews = { ...previews };
    
    acceptedFiles.forEach(file => {
      if (file.type.startsWith('image/')) {
        const preview = URL.createObjectURL(file);
        newPreviews[file.name] = {
          type: 'image',
          url: preview
        };
      } else if (file.type === 'application/pdf') {
        const preview = URL.createObjectURL(file);
        newPreviews[file.name] = {
          type: 'pdf',
          url: preview
        };
      } else {
        // For other file types, show an icon
        newPreviews[file.name] = {
          type: 'other',
          url: null,
          icon: getFileIcon(file.type)
        };
      }
    });
    
    setPreviews(newPreviews);
    
    if (onFilesChange) {
      onFilesChange(newFiles);
    }
  }, [files, previews, maxFiles, onFilesChange]);

  const removeFile = (fileName) => {
    const newFiles = files.filter(file => file.name !== fileName);
    setFiles(newFiles);
    
    // Clean up preview URL to avoid memory leaks
    if (previews[fileName] && previews[fileName].url) {
      URL.revokeObjectURL(previews[fileName].url);
    }
    
    const newPreviews = { ...previews };
    delete newPreviews[fileName];
    setPreviews(newPreviews);
    
    if (onFilesChange) {
      onFilesChange(newFiles);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif'],
      'application/pdf': ['.pdf'],
      'text/*': ['.txt', '.csv'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxSize,
    maxFiles: maxFiles - files.length
  });

  // Clean up URLs on unmount
  useEffect(() => {
    return () => {
      Object.values(previews).forEach(preview => {
        if (preview.url) {
          URL.revokeObjectURL(preview.url);
        }
      });
    };
  }, [previews]);

  return (
    <div className="file-upload-container">
      <div {...getRootProps({ className: `dropzone ${isDragActive ? 'active' : ''}` })}>
        <input {...getInputProps()} />
        <div className="dropzone-content">
          <div className="upload-icon">📁</div>
          <p>拖放文件到这里，或点击选择文件</p>
          <p className="dropzone-hint">支持图片、PDF等文件格式，单个文件最大 {formatFileSize(maxSize)}</p>
        </div>
      </div>
      
      {files.length > 0 && (
        <div className="file-previews">
          <h4>已选择的文件 ({files.length}/{maxFiles})</h4>
          <div className="preview-grid">
            {files.map(file => (
              <div key={file.name} className="preview-item">
                <div className="preview-content">
                  {previews[file.name] && previews[file.name].type === 'image' && (
                    <img 
                      src={previews[file.name].url} 
                      alt={file.name}
                      className="preview-image"
                    />
                  )}
                  {previews[file.name] && previews[file.name].type === 'pdf' && (
                    <div className="preview-pdf">
                      <iframe 
                        src={previews[file.name].url} 
                        title={file.name}
                        className="preview-iframe"
                      />
                      <div className="pdf-overlay">PDF 预览</div>
                    </div>
                  )}
                  {previews[file.name] && previews[file.name].type === 'other' && (
                    <div className="preview-other">
                      <div className="file-icon">{previews[file.name].icon}</div>
                      <div className="file-type-label">{file.type || '未知类型'}</div>
                    </div>
                  )}
                </div>
                <div className="file-info">
                  <div className="file-name" title={file.name}>{file.name}</div>
                  <div className="file-size">{formatFileSize(file.size)}</div>
                  <button 
                    className="remove-button"
                    onClick={() => removeFile(file.name)}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Helper function to get file icon based on MIME type
const getFileIcon = (mimeType) => {
  if (!mimeType) return '📄';
  
  if (mimeType.includes('text')) return '📝';
  if (mimeType.includes('word') || mimeType.includes('document')) return '📄';
  if (mimeType.includes('excel') || mimeType.includes('spreadsheet')) return '📊';
  if (mimeType.includes('powerpoint') || mimeType.includes('presentation')) return '📈';
  if (mimeType.includes('zip') || mimeType.includes('compressed')) return '🗜️';
  if (mimeType.includes('audio')) return '🎵';
  if (mimeType.includes('video')) return '🎬';
  
  return '📄';
};

// Helper function to format file size
const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export default FileUploadWithPreview;