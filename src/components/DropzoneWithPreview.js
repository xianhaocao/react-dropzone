import React, { useCallback } from 'react';
import PropTypes from 'prop-types';
import { useDropzone } from '../index.js';
import useFilePreviews from '../hooks/useFilePreviews.js';
import FilePreview from './FilePreview.js';

const defaultStyles = {
  container: {
    padding: 20,
    maxWidth: 800,
    margin: '0 auto'
  },
  dropzone: {
    border: '2px dashed #cccccc',
    borderRadius: 8,
    padding: 40,
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'all 0.3s',
    backgroundColor: '#fafafa'
  },
  dropzoneActive: {
    borderColor: '#2196f3',
    backgroundColor: '#e3f2fd'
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
    marginTop: 20,
    display: 'flex',
    flexWrap: 'wrap',
    gap: 16
  },
  emptyState: {
    color: '#999',
    fontSize: 14,
    marginTop: 20
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333'
  },
  instructions: {
    color: '#666',
    fontSize: 14,
    marginTop: 8
  },
  fileCount: {
    color: '#666',
    fontSize: 14,
    marginBottom: 12
  },
  loadingText: {
    color: '#666',
    fontSize: 14,
    marginTop: 12
  }
};

const DropzoneWithPreview = React.forwardRef(({
  accept = {
    'image/*': [],
    'application/pdf': [],
    'video/*': [],
    'audio/*': []
  },
  multiple = true,
  maxFiles = 0,
  maxSize = Infinity,
  minSize = 0,
  onFilesAdded,
  onFilesRemoved,
  onFilePreviewGenerated,
  styles = {},
  previewStyles = {},
  showDelete = true,
  disabled = false,
  noClick = false,
  noKeyboard = false,
  noDrag = false
}, ref) => {
  const { files, previews, loading, addFiles, removeFile, clearFiles } = useFilePreviews([]);

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      addFiles(acceptedFiles);
      if (onFilesAdded) {
        onFilesAdded(acceptedFiles);
      }
    }
  }, [addFiles, onFilesAdded]);

  const onDelete = useCallback((fileId) => {
    const file = files.find(f => f.id === fileId);
    removeFile(fileId);
    if (onFilesRemoved && file) {
      onFilesRemoved([file]);
    }
  }, [files, removeFile, onFilesRemoved]);

  const { getRootProps, getInputProps, isDragActive, isDragAccept, isDragReject } = useDropzone({
    accept,
    multiple,
    maxFiles,
    maxSize,
    minSize,
    onDrop,
    disabled,
    noClick,
    noKeyboard,
    noDrag
  });

  const getDropzoneStyle = () => {
    let baseStyle = { ...defaultStyles.dropzone, ...styles.dropzone };

    if (isDragAccept) {
      baseStyle = { ...baseStyle, ...defaultStyles.dropzoneAccept, ...styles.dropzoneAccept };
    } else if (isDragReject) {
      baseStyle = { ...baseStyle, ...defaultStyles.dropzoneReject, ...styles.dropzoneReject };
    } else if (isDragActive) {
      baseStyle = { ...baseStyle, ...defaultStyles.dropzoneActive, ...styles.dropzoneActive };
    }

    return baseStyle;
  };

  const mergedStyles = {
    container: { ...defaultStyles.container, ...styles.container },
    previewsContainer: { ...defaultStyles.previewsContainer, ...styles.previewsContainer },
    emptyState: { ...defaultStyles.emptyState, ...styles.emptyState },
    title: { ...defaultStyles.title, ...styles.title },
    instructions: { ...defaultStyles.instructions, ...styles.instructions },
    fileCount: { ...defaultStyles.fileCount, ...styles.fileCount },
    loadingText: { ...defaultStyles.loadingText, ...styles.loadingText }
  };

  return (
    <div style={mergedStyles.container}>
      <div style={mergedStyles.title}>文件上传</div>

      <div
        {...getRootProps()}
        style={getDropzoneStyle()}
      >
        <input {...getInputProps()} />

        {isDragActive ? (
          <div>
            <div style={{ fontSize: 32, marginBottom: 8 }}>
              {isDragAccept ? '✓' : isDragReject ? '✗' : '📁'}
            </div>
            <div style={{ fontSize: 18 }}>
              {isDragAccept
                ? '松开以上传文件'
                : isDragReject
                ? '不支持的文件类型'
                : '拖放文件到这里'}
            </div>
          </div>
        ) : (
          <div>
            <div style={{ fontSize: 32, marginBottom: 8 }}>📁</div>
            <div style={{ fontSize: 18 }}>拖放文件到这里，或点击选择文件</div>
            <div style={mergedStyles.instructions}>
              {multiple ? '支持多文件上传' : '仅支持单文件上传'}
              {maxFiles > 0 && `，最多 ${maxFiles} 个文件`}
            </div>
          </div>
        )}
      </div>

      {files.length > 0 && (
        <div>
          <div style={mergedStyles.fileCount}>
            已选择 {files.length} 个文件
            {loading && <span style={mergedStyles.loadingText}>（预览生成中...）</span>}
          </div>

          <div style={mergedStyles.previewsContainer}>
            {files.map((file) => (
              <FilePreview
                key={file.id}
                file={file}
                preview={previews.get(file.id)}
                onDelete={showDelete ? onDelete : null}
                loading={loading}
                error={null}
                styles={previewStyles}
              />
            ))}
          </div>
        </div>
      )}

      {files.length === 0 && !loading && (
        <div style={mergedStyles.emptyState}>
          暂无已选择的文件
        </div>
      )}
    </div>
  );
});

DropzoneWithPreview.displayName = 'DropzoneWithPreview';

DropzoneWithPreview.propTypes = {
  accept: PropTypes.objectOf(PropTypes.arrayOf(PropTypes.string)),
  multiple: PropTypes.bool,
  maxFiles: PropTypes.number,
  maxSize: PropTypes.number,
  minSize: PropTypes.number,
  onFilesAdded: PropTypes.func,
  onFilesRemoved: PropTypes.func,
  onFilePreviewGenerated: PropTypes.func,
  styles: PropTypes.object,
  previewStyles: PropTypes.object,
  showDelete: PropTypes.bool,
  disabled: PropTypes.bool,
  noClick: PropTypes.bool,
  noKeyboard: PropTypes.bool,
  noDrag: PropTypes.bool
};

export default DropzoneWithPreview;
