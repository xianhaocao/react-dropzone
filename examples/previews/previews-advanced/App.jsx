import React, { useEffect, useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import FilePreview, { formatFileSize } from './FilePreview';

// 样式定义
const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  title: {
    textAlign: 'center',
    color: '#333',
    marginBottom: '30px',
  },
  dropzone: {
    border: '2px dashed #cccccc',
    borderRadius: '12px',
    padding: '40px 20px',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    backgroundColor: '#fafafa',
  },
  dropzoneActive: {
    borderColor: '#2196F3',
    backgroundColor: '#E3F2FD',
  },
  dropzoneAccept: {
    borderColor: '#4CAF50',
    backgroundColor: '#E8F5E9',
  },
  dropzoneReject: {
    borderColor: '#f44336',
    backgroundColor: '#FFEBEE',
  },
  uploadIcon: {
    fontSize: '48px',
    marginBottom: '10px',
  },
  uploadText: {
    fontSize: '16px',
    color: '#666',
    margin: '10px 0',
  },
  uploadHint: {
    fontSize: '12px',
    color: '#999',
  },
  previewsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: '30px',
    gap: '15px',
  },
  fileList: {
    marginTop: '30px',
  },
  fileListTitle: {
    fontSize: '18px',
    fontWeight: 'bold',
    marginBottom: '15px',
    color: '#333',
  },
  fileListTable: {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: '#fff',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  tableHeader: {
    backgroundColor: '#f5f5f5',
    padding: '12px',
    textAlign: 'left',
    fontWeight: '600',
    color: '#666',
    borderBottom: '1px solid #e0e0e0',
  },
  tableCell: {
    padding: '12px',
    borderBottom: '1px solid #e0e0e0',
    color: '#333',
  },
  removeButton: {
    backgroundColor: '#ff4444',
    color: 'white',
    border: 'none',
    padding: '6px 12px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px',
  },
  clearButton: {
    backgroundColor: '#666',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    marginTop: '20px',
    display: 'block',
    margin: '20px auto 0',
  },
  stats: {
    display: 'flex',
    justifyContent: 'center',
    gap: '30px',
    marginTop: '20px',
    padding: '15px',
    backgroundColor: '#f5f5f5',
    borderRadius: '8px',
  },
  statItem: {
    textAlign: 'center',
  },
  statValue: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#2196F3',
  },
  statLabel: {
    fontSize: '12px',
    color: '#666',
    marginTop: '4px',
  },
};

/**
 * 高级文件预览示例应用
 * 
 * 功能特点：
 * 1. 支持多种文件类型预览（图片、PDF、视频、音频、文本）
 * 2. 拖拽上传文件
 * 3. 显示文件列表和统计信息
 * 4. 可删除单个文件或清空所有文件
 * 5. 自动释放内存，避免内存泄漏
 */
function App() {
  const [files, setFiles] = useState([]);

  // 文件处理函数
  const onDrop = useCallback((acceptedFiles) => {
    setFiles((prevFiles) => [
      ...prevFiles,
      ...acceptedFiles.map((file) => ({
        file,
        preview: URL.createObjectURL(file),
        id: Math.random().toString(36).substring(7),
      })),
    ]);
  }, []);

  // 配置 dropzone
  const {
    getRootProps,
    getInputProps,
    isDragActive,
    isDragAccept,
    isDragReject,
  } = useDropzone({
    onDrop,
    accept: {
      'image/*': [],
      'application/pdf': [],
      'video/*': [],
      'audio/*': [],
      'text/*': [],
    },
    multiple: true,
  });

  // 清理内存
  useEffect(() => {
    return () => {
      files.forEach((f) => URL.revokeObjectURL(f.preview));
    };
  }, [files]);

  // 删除单个文件
  const removeFile = (id) => {
    setFiles((prevFiles) => {
      const fileToRemove = prevFiles.find((f) => f.id === id);
      if (fileToRemove) {
        URL.revokeObjectURL(fileToRemove.preview);
      }
      return prevFiles.filter((f) => f.id !== id);
    });
  };

  // 清空所有文件
  const clearAllFiles = () => {
    files.forEach((f) => URL.revokeObjectURL(f.preview));
    setFiles([]);
  };

  // 计算统计信息
  const totalFiles = files.length;
  const totalSize = files.reduce((sum, f) => sum + f.file.size, 0);

  // 动态样式
  const getDropzoneStyle = () => {
    let style = { ...styles.dropzone };
    if (isDragActive) {
      style = { ...style, ...styles.dropzoneActive };
    }
    if (isDragAccept) {
      style = { ...style, ...styles.dropzoneAccept };
    }
    if (isDragReject) {
      style = { ...style, ...styles.dropzoneReject };
    }
    return style;
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📁 文件预览上传组件</h1>

      {/* 拖放区域 */}
      <div {...getRootProps({ style: getDropzoneStyle() })}>
        <input {...getInputProps()} />
        <div style={styles.uploadIcon}>
          {isDragActive ? '📂' : '📁'}
        </div>
        <p style={styles.uploadText}>
          {isDragActive
            ? isDragAccept
              ? '✅ 释放以上传文件'
              : '❌ 不支持的文件类型'
            : '拖放文件到这里，或点击选择文件'}
        </p>
        <p style={styles.uploadHint}>
          支持图片、PDF、视频、音频、文本等多种格式
        </p>
      </div>

      {/* 统计信息 */}
      {totalFiles > 0 && (
        <div style={styles.stats}>
          <div style={styles.statItem}>
            <div style={styles.statValue}>{totalFiles}</div>
            <div style={styles.statLabel}>文件数量</div>
          </div>
          <div style={styles.statItem}>
            <div style={styles.statValue}>{formatFileSize(totalSize)}</div>
            <div style={styles.statLabel}>总大小</div>
          </div>
        </div>
      )}

      {/* 文件预览 */}
      {files.length > 0 && (
        <>
          <div style={styles.previewsContainer}>
            {files.map(({ file, preview, id }) => (
              <FilePreview
                key={id}
                file={file}
                preview={preview}
                showInfo={true}
              />
            ))}
          </div>

          {/* 文件列表 */}
          <div style={styles.fileList}>
            <h3 style={styles.fileListTitle}>文件列表</h3>
            <table style={styles.fileListTable}>
              <thead>
                <tr>
                  <th style={styles.tableHeader}>文件名</th>
                  <th style={styles.tableHeader}>类型</th>
                  <th style={styles.tableHeader}>大小</th>
                  <th style={styles.tableHeader}>操作</th>
                </tr>
              </thead>
              <tbody>
                {files.map(({ file, id }) => (
                  <tr key={id}>
                    <td style={styles.tableCell}>{file.name}</td>
                    <td style={styles.tableCell}>
                      {file.type || '未知类型'}
                    </td>
                    <td style={styles.tableCell}>
                      {formatFileSize(file.size)}
                    </td>
                    <td style={styles.tableCell}>
                      <button
                        style={styles.removeButton}
                        onClick={() => removeFile(id)}
                      >
                        删除
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button style={styles.clearButton} onClick={clearAllFiles}>
            清空所有文件
          </button>
        </>
      )}
    </div>
  );
}

export default App;
