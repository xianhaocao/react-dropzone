import React, { useMemo } from 'react';
import PropTypes from 'prop-types';

/**
 * 获取文件类型的辅助函数
 * @param {File} file - 文件对象
 * @returns {string} 文件类型分类
 */
export function getFileType(file) {
  if (!file) return 'unknown';
  
  const mimeType = file.type || '';
  const fileName = file.name || '';
  const extension = fileName.split('.').pop().toLowerCase();
  
  // 图片类型
  if (mimeType.startsWith('image/') || 
      ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp', 'ico'].includes(extension)) {
    return 'image';
  }
  
  // PDF 类型
  if (mimeType === 'application/pdf' || extension === 'pdf') {
    return 'pdf';
  }
  
  // 视频类型
  if (mimeType.startsWith('video/') || 
      ['mp4', 'webm', 'ogg', 'mov', 'avi', 'mkv'].includes(extension)) {
    return 'video';
  }
  
  // 音频类型
  if (mimeType.startsWith('audio/') || 
      ['mp3', 'wav', 'ogg', 'aac', 'flac', 'm4a'].includes(extension)) {
    return 'audio';
  }
  
  // 文本类型
  if (mimeType.startsWith('text/') || 
      ['txt', 'json', 'csv', 'xml', 'md', 'log'].includes(extension) ||
      ['js', 'jsx', 'ts', 'tsx', 'html', 'css', 'py', 'java', 'cpp', 'c', 'h', 'go', 'rs', 'php', 'rb'].includes(extension)) {
    return 'text';
  }
  
  return 'unknown';
}

/**
 * 格式化文件大小
 * @param {number} bytes - 字节数
 * @returns {string} 格式化后的大小
 */
export function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// 样式定义
const styles = {
  container: {
    display: 'inline-flex',
    flexDirection: 'column',
    alignItems: 'center',
    margin: '10px',
    padding: '10px',
    border: '1px solid #eaeaea',
    borderRadius: '8px',
    backgroundColor: '#fafafa',
    maxWidth: '300px',
  },
  previewWrapper: {
    width: '100%',
    minHeight: '150px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: '4px',
    overflow: 'hidden',
  },
  image: {
    maxWidth: '100%',
    maxHeight: '200px',
    objectFit: 'contain',
  },
  pdf: {
    width: '100%',
    height: '300px',
    border: 'none',
  },
  video: {
    maxWidth: '100%',
    maxHeight: '200px',
  },
  audio: {
    width: '100%',
  },
  text: {
    width: '100%',
    maxHeight: '200px',
    overflow: 'auto',
    backgroundColor: '#fff',
    padding: '10px',
    fontFamily: 'monospace',
    fontSize: '12px',
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-all',
  },
  fileInfo: {
    marginTop: '10px',
    textAlign: 'center',
    fontSize: '12px',
    color: '#666',
  },
  fileName: {
    fontWeight: 'bold',
    marginBottom: '4px',
    wordBreak: 'break-all',
  },
  fileIcon: {
    fontSize: '64px',
    color: '#999',
  },
  unknownFile: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '20px',
  }
};

/**
 * 图片预览组件
 */
function ImagePreview({ preview, file }) {
  return (
    <img
      src={preview}
      alt={file.name}
      style={styles.image}
      onLoad={() => URL.revokeObjectURL(preview)}
    />
  );
}

ImagePreview.propTypes = {
  preview: PropTypes.string.isRequired,
  file: PropTypes.object.isRequired,
};

/**
 * PDF 预览组件
 */
function PdfPreview({ preview, file }) {
  return (
    <object
      data={preview}
      type="application/pdf"
      style={styles.pdf}
    >
      <iframe
        src={preview}
        style={styles.pdf}
        title={file.name}
      >
        <p>无法显示 PDF，<a href={preview} target="_blank" rel="noopener noreferrer">点击下载</a></p>
      </iframe>
    </object>
  );
}

PdfPreview.propTypes = {
  preview: PropTypes.string.isRequired,
  file: PropTypes.object.isRequired,
};

/**
 * 视频预览组件
 */
function VideoPreview({ preview, file }) {
  return (
    <video
      controls
      style={styles.video}
      preload="metadata"
    >
      <source src={preview} type={file.type} />
      您的浏览器不支持视频标签
    </video>
  );
}

VideoPreview.propTypes = {
  preview: PropTypes.string.isRequired,
  file: PropTypes.object.isRequired,
};

/**
 * 音频预览组件
 */
function AudioPreview({ preview, file }) {
  return (
    <audio
      controls
      style={styles.audio}
      preload="metadata"
    >
      <source src={preview} type={file.type} />
      您的浏览器不支持音频标签
    </audio>
  );
}

AudioPreview.propTypes = {
  preview: PropTypes.string.isRequired,
  file: PropTypes.object.isRequired,
};

/**
 * 文本预览组件
 */
function TextPreview({ file }) {
  const [content, setContent] = React.useState('加载中...');
  
  React.useEffect(() => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      // 限制显示长度
      setContent(text.length > 1000 ? text.substring(0, 1000) + '...' : text);
    };
    reader.onerror = () => {
      setContent('无法读取文件内容');
    };
    reader.readAsText(file);
  }, [file]);
  
  return (
    <pre style={styles.text}>{content}</pre>
  );
}

TextPreview.propTypes = {
  file: PropTypes.object.isRequired,
};

/**
 * 未知文件类型预览
 */
function UnknownPreview({ file }) {
  return (
    <div style={styles.unknownFile}>
      <div style={styles.fileIcon}>📄</div>
      <div>无法预览此文件类型</div>
    </div>
  );
}

UnknownPreview.propTypes = {
  file: PropTypes.object.isRequired,
};

/**
 * 文件预览主组件
 * 
 * @param {Object} props
 * @param {File} props.file - 文件对象
 * @param {string} props.preview - 通过 URL.createObjectURL 创建的预览 URL
 * @param {boolean} props.showInfo - 是否显示文件信息
 * @param {Object} props.style - 自定义样式
 */
function FilePreview({ file, preview, showInfo = true, style = {} }) {
  const fileType = useMemo(() => getFileType(file), [file]);
  
  const renderPreview = () => {
    switch (fileType) {
      case 'image':
        return <ImagePreview preview={preview} file={file} />;
      case 'pdf':
        return <PdfPreview preview={preview} file={file} />;
      case 'video':
        return <VideoPreview preview={preview} file={file} />;
      case 'audio':
        return <AudioPreview preview={preview} file={file} />;
      case 'text':
        return <TextPreview file={file} />;
      default:
        return <UnknownPreview file={file} />;
    }
  };
  
  return (
    <div style={{ ...styles.container, ...style }}>
      <div style={styles.previewWrapper}>
        {renderPreview()}
      </div>
      {showInfo && (
        <div style={styles.fileInfo}>
          <div style={styles.fileName}>{file.name}</div>
          <div>{formatFileSize(file.size)}</div>
          <div style={{ color: '#999', fontSize: '11px' }}>{file.type || '未知类型'}</div>
        </div>
      )}
    </div>
  );
}

FilePreview.propTypes = {
  file: PropTypes.object.isRequired,
  preview: PropTypes.string.isRequired,
  showInfo: PropTypes.bool,
  style: PropTypes.object,
};

export default FilePreview;
