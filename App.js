import React, { useState } from 'react';
import FileUploadWithPreview from './src/FileUploadWithPreview';
import './App.css';

function App() {
  const [files, setFiles] = useState([]);
  
  const handleFilesChange = (newFiles) => {
    setFiles(newFiles);
  };
  
  const handleUpload = () => {
    if (files.length === 0) {
      alert('请先选择文件');
      return;
    }
    
    // 模拟文件上传
    console.log('准备上传的文件:', files);
    alert(`成功选择 ${files.length} 个文件，准备上传`);
  };
  
  return (
    <div className="app">
      <header className="app-header">
        <h1>文件上传预览组件</h1>
        <p>支持图片、PDF等多种文件类型的预览</p>
      </header>
      
      <main className="app-main">
        <FileUploadWithPreview 
          onFilesChange={handleFilesChange}
          maxFiles={5}
          maxSize={10 * 1024 * 1024} // 10MB
        />
        
        {files.length > 0 && (
          <div className="upload-section">
            <button 
              className="upload-button"
              onClick={handleUpload}
            >
              上传 {files.length} 个文件
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;