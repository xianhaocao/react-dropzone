import React, { useRef, useEffect } from 'react';
import PropTypes from 'prop-types';

const defaultStyles = {
  container: {
    position: 'relative',
    display: 'inline-block',
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#f5f5f5',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    margin: '0 8px 8px 0'
  },
  preview: {
    width: 150,
    height: 150,
    objectFit: 'cover',
    display: 'block'
  },
  pdfContainer: {
    width: 150,
    height: 150,
    backgroundColor: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  pdfIcon: {
    fontSize: 48,
    color: '#d32f2f'
  },
  pdfText: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
    textAlign: 'center',
    padding: '0 8px'
  },
  videoPreview: {
    width: 150,
    height: 150,
    objectFit: 'cover',
    backgroundColor: '#000'
  },
  audioContainer: {
    width: 150,
    height: 150,
    backgroundColor: '#1a1a1a',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center'
  },
  audioIcon: {
    fontSize: 48,
    color: '#1db954'
  },
  audioText: {
    fontSize: 12,
    color: '#fff',
    marginTop: 8,
    textAlign: 'center',
    padding: '0 8px'
  },
  otherContainer: {
    width: 150,
    height: 150,
    backgroundColor: '#e0e0e0',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center'
  },
  otherIcon: {
    fontSize: 48,
    color: '#666'
  },
  otherText: {
    fontSize: 11,
    color: '#666',
    marginTop: 8,
    textAlign: 'center',
    padding: '0 8px',
    wordBreak: 'break-word'
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0,
    transition: 'opacity 0.2s',
    cursor: 'pointer'
  },
  overlayVisible: {
    opacity: 1
  },
  deleteButton: {
    background: 'rgba(255,255,255,0.9)',
    border: 'none',
    borderRadius: '50%',
    width: 32,
    height: 32,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    fontSize: 16,
    color: '#333'
  },
  fileName: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    color: '#fff',
    padding: '4px 8px',
    fontSize: 11,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  },
  loadingContainer: {
    width: 150,
    height: 150,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5'
  },
  spinner: {
    border: '3px solid #f3f3f3',
    borderTop: '3px solid #3498db',
    borderRadius: '50%',
    width: 30,
    height: 30,
    animation: 'spin 1s linear infinite'
  },
  errorContainer: {
    width: 150,
    height: 150,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffebee',
    color: '#c62828'
  }
};

const ImagePreview = ({ preview, fileName }) => (
  <>
    <img
      src={preview.url}
      alt={fileName}
      style={defaultStyles.preview}
      onError={(e) => {
        e.target.style.display = 'none';
      }}
    />
    <div style={defaultStyles.fileName}>{fileName}</div>
  </>
);

const PDFPreview = ({ preview, fileName }) => (
  <>
    <div style={defaultStyles.pdfContainer}>
      <div style={defaultStyles.pdfIcon}>📄</div>
      <div style={defaultStyles.pdfText}>PDF 文件</div>
    </div>
    <div style={defaultStyles.fileName}>{fileName}</div>
  </>
);

const VideoPreview = ({ preview, fileName }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
    }
  }, [preview]);

  return (
    <>
      <video
        ref={videoRef}
        src={preview.url}
        style={defaultStyles.videoPreview}
        controls
        preload="metadata"
      />
      <div style={defaultStyles.fileName}>{fileName}</div>
    </>
  );
};

const AudioPreview = ({ preview, fileName }) => (
  <>
    <div style={defaultStyles.audioContainer}>
      <div style={defaultStyles.audioIcon}>🎵</div>
      <div style={defaultStyles.audioText}>音频文件</div>
      <audio
        src={preview.url}
        style={{ width: '100%', marginTop: 8 }}
        controls
      />
    </div>
    <div style={defaultStyles.fileName}>{fileName}</div>
  </>
);

const OtherPreview = ({ fileName }) => (
  <div style={defaultStyles.otherContainer}>
    <div style={defaultStyles.otherIcon}>📎</div>
    <div style={defaultStyles.otherText}>{fileName}</div>
  </div>
);

const LoadingPreview = () => (
  <div style={defaultStyles.loadingContainer}>
    <div style={defaultStyles.spinner} />
  </div>
);

const ErrorPreview = ({ error }) => (
  <div style={defaultStyles.errorContainer}>
    <span>预览失败</span>
  </div>
);

const FilePreview = React.forwardRef(({
  file,
  preview,
  onDelete,
  loading = false,
  error = null,
  showDelete = true,
  styles = {}
}, ref) => {
  const containerRef = useRef(null);
  const [showOverlay, setShowOverlay] = React.useState(false);
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  const handleMouseEnter = () => {
    if (showDelete && onDelete) {
      setShowOverlay(true);
    }
  };

  const handleMouseLeave = () => {
    setShowOverlay(false);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (onDelete) {
      onDelete(file.id);
    }
  };

  const mergedStyles = {
    container: { ...defaultStyles.container, ...styles.container },
    overlay: { ...defaultStyles.overlay, ...(showOverlay ? defaultStyles.overlayVisible : {}), ...styles.overlay }
  };

  const renderPreview = () => {
    if (loading) {
      return <LoadingPreview />;
    }

    if (error) {
      return <ErrorPreview error={error} />;
    }

    if (!preview) {
      return <OtherPreview fileName={file.name} />;
    }

    switch (preview.type) {
      case 'image':
        return <ImagePreview preview={preview} fileName={file.name} />;
      case 'pdf':
        return <PDFPreview preview={preview} fileName={file.name} />;
      case 'video':
        return <VideoPreview preview={preview} fileName={file.name} />;
      case 'audio':
        return <AudioPreview preview={preview} fileName={file.name} />;
      default:
        return <OtherPreview fileName={file.name} />;
    }
  };

  return (
    <div
      ref={(el) => {
        containerRef.current = el;
        if (typeof ref === 'function') {
          ref(el);
        } else if (ref) {
          ref.current = el;
        }
      }}
      style={mergedStyles.container}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {renderPreview()}

      {showDelete && onDelete && (
        <div
          style={mergedStyles.overlay}
          onClick={handleDelete}
        >
          <div style={defaultStyles.deleteButton}>✕</div>
        </div>
      )}
    </div>
  );
});

FilePreview.displayName = 'FilePreview';

FilePreview.propTypes = {
  file: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    type: PropTypes.string,
    size: PropTypes.number
  }).isRequired,
  preview: PropTypes.shape({
    type: PropTypes.oneOf(['image', 'pdf', 'video', 'audio']),
    url: PropTypes.string,
    width: PropTypes.number,
    height: PropTypes.number,
    page: PropTypes.number,
    duration: PropTypes.number
  }),
  onDelete: PropTypes.func,
  loading: PropTypes.bool,
  error: PropTypes.object,
  showDelete: PropTypes.bool,
  styles: PropTypes.shape({
    container: PropTypes.object,
    overlay: PropTypes.object
  })
};

export default FilePreview;
