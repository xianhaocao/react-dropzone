import React from 'react';
import DropzoneWithPreview from '../../src/components/DropzoneWithPreview.js';

const previewsStyles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    maxWidth: 1000,
    margin: '0 auto',
    padding: '20px'
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#333'
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 16,
    color: '#666'
  },
  section: {
    marginBottom: 40,
    padding: 20,
    borderRadius: 8,
    backgroundColor: '#fff',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
  },
  featureList: {
    listStyle: 'none',
    padding: 0
  },
  featureItem: {
    padding: '8px 0',
    borderBottom: '1px solid #eee',
    display: 'flex',
    alignItems: 'center'
  },
  featureIcon: {
    fontSize: 20,
    marginRight: 12,
    minWidth: 24
  }
};

const PreviewsExample = () => {
  const handleFilesAdded = (files) => {
    console.log('Files added:', files);
  };

  const handleFilesRemoved = (files) => {
    console.log('Files removed:', files);
  };

  return (
    <div style={previewsStyles.container}>
      <div style={previewsStyles.title}>📄 文件预览示例</div>

      <div style={previewsStyles.section}>
        <div style={previewsStyles.subtitle}>功能特性</div>
        <ul style={previewsStyles.featureList}>
          <li style={previewsStyles.featureItem}>
            <span style={previewsStyles.featureIcon}>🖼️</span>
            图片预览 - 支持 JPG、PNG、GIF 等格式
          </li>
          <li style={previewsStyles.featureItem}>
            <span style={previewsStyles.featureIcon}>📄</span>
            PDF 预览 - 显示 PDF 图标和文件名
          </li>
          <li style={previewsStyles.featureItem}>
            <span style={previewsStyles.featureIcon}>🎥</span>
            视频预览 - 支持 MP4、WebM 等格式，带播放控件
          </li>
          <li style={previewsStyles.featureItem}>
            <span style={previewsStyles.featureIcon}>🎵</span>
            音频预览 - 支持 MP3、WAV 等格式，带播放控件
          </li>
          <li style={previewsStyles.featureItem}>
            <span style={previewsStyles.featureIcon}>🗑️</span>
            删除功能 - 鼠标悬停显示删除按钮
          </li>
          <li style={previewsStyles.featureItem}>
            <span style={previewsStyles.featureIcon}>⚡</span>
            实时预览 - 上传前即可查看文件内容
          </li>
          <li style={previewsStyles.featureItem}>
            <span style={previewsStyles.featureIcon}>📊</span>
            文件计数 - 显示已选择的文件数量
          </li>
        </ul>
      </div>

      <div style={previewsStyles.section}>
        <div style={previewsStyles.subtitle}>文件上传区域</div>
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
          onFilesAdded={handleFilesAdded}
          onFilesRemoved={handleFilesRemoved}
          styles={{
            container: {
              maxWidth: '100%'
            },
            dropzone: {
              border: '2px dashed #2196f3',
              borderRadius: 12,
              padding: 60,
              transition: 'all 0.3s ease'
            },
            dropzoneActive: {
              borderColor: '#4caf50',
              borderStyle: 'solid',
              backgroundColor: '#f1f8e9'
            },
            dropzoneAccept: {
              borderColor: '#4caf50',
              borderStyle: 'solid',
              backgroundColor: '#e8f5e9'
            },
            dropzoneReject: {
              borderColor: '#f44336',
              borderStyle: 'solid',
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
      </div>

      <div style={previewsStyles.section}>
        <div style={previewsStyles.subtitle}>使用说明</div>
        <ul style={previewsStyles.featureList}>
          <li style={previewsStyles.featureItem}>
            <span style={previewsStyles.featureIcon}>1️⃣</span>
            点击上传区域或拖拽文件到指定区域
          </li>
          <li style={previewsStyles.featureItem}>
            <span style={previewsStyles.featureIcon}>2️⃣</span>
            系统会自动生成预览图（图片、PDF、视频、音频）
          </li>
          <li style={previewsStyles.featureItem}>
            <span style={previewsStyles.featureIcon}>3️⃣</span>
            鼠标悬停在预览图上可以删除不需要的文件
          </li>
          <li style={previewsStyles.featureItem}>
            <span style={previewsStyles.featureIcon}>4️⃣</span>
            确认所有文件正确后，可提交上传
          </li>
        </ul>
      </div>
    </div>
  );
};

export default PreviewsExample;
