import React, { useState } from "react";
import Dropzone from "./index";
import { FilePreview, FilePreviewList } from "./FilePreview";

export function DropzoneWithPreview() {
  const [files, setFiles] = useState([]);

  const { getRootProps, getInputProps } = Dropzone({
    accept: {
      "image/*": [".png", ".jpg", ".jpeg", ".gif", ".webp"],
      "application/pdf": [".pdf"],
    },
    onDrop: (acceptedFiles) => {
      setFiles(acceptedFiles);
    },
  });

  const containerStyle = {
    padding: "40px",
    fontFamily: "Arial, sans-serif",
    maxWidth: "1200px",
    margin: "0 auto",
  };

  const dropzoneStyle = {
    border: "2px dashed #cccccc",
    borderRadius: "8px",
    padding: "40px",
    textAlign: "center",
    backgroundColor: "#fafafa",
    cursor: "pointer",
    transition: "all 0.3s ease",
  };

  const dropzoneHoverStyle = {
    borderColor: "#2196f3",
    backgroundColor: "#e3f2fd",
  };

  const titleStyle = {
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "24px",
    color: "#333",
  };

  const dropzoneTextStyle = {
    fontSize: "16px",
    color: "#666",
  };

  const [isHovered, setIsHovered] = useState(false);

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>文件上传预览示例</h1>

      <div
        {...getRootProps()}
        style={
          isHovered
            ? { ...dropzoneStyle, ...dropzoneHoverStyle }
            : dropzoneStyle
        }
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <input {...getInputProps()} />
        <p style={dropzoneTextStyle}>拖放文件到此处，或点击选择文件</p>
        <p style={{ fontSize: "14px", color: "#999", marginTop: "8px" }}>
          支持图片和 PDF 文件
        </p>
      </div>

      {files.length > 0 && (
        <div style={{ marginTop: "32px" }}>
          <h2 style={{ fontSize: "20px", marginBottom: "16px", color: "#333" }}>
            已选择的文件 ({files.length})
          </h2>
          <FilePreviewList files={files} />
        </div>
      )}
    </div>
  );
}

export function SingleFilePreviewExample() {
  const [file, setFile] = useState(null);

  const { getRootProps, getInputProps } = Dropzone({
    accept: {
      "image/*": [".png", ".jpg", ".jpeg", ".gif", ".webp"],
      "application/pdf": [".pdf"],
    },
    maxFiles: 1,
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        setFile(acceptedFiles[0]);
      }
    },
  });

  const containerStyle = {
    padding: "40px",
    fontFamily: "Arial, sans-serif",
    maxWidth: "800px",
    margin: "0 auto",
  };

  const dropzoneStyle = {
    border: "2px dashed #cccccc",
    borderRadius: "8px",
    padding: "40px",
    textAlign: "center",
    backgroundColor: "#fafafa",
    cursor: "pointer",
    marginBottom: "24px",
  };

  const titleStyle = {
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "24px",
    color: "#333",
  };

  const buttonStyle = {
    padding: "10px 20px",
    backgroundColor: "#f44336",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    marginTop: "16px",
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>单文件预览示例</h1>

      <div {...getRootProps()} style={dropzoneStyle}>
        <input {...getInputProps()} />
        <p style={{ fontSize: "16px", color: "#666" }}>
          {file ? "点击更换文件" : "拖放文件到此处，或点击选择文件"}
        </p>
      </div>

      {file && (
        <div>
          <FilePreview file={file} />
          <button style={buttonStyle} onClick={() => setFile(null)}>
            清除文件
          </button>
        </div>
      )}
    </div>
  );
}
