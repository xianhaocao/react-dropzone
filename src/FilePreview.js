import React from "react";
import PropTypes from "prop-types";
import { useFilePreview, isImageFile, isPdfFile } from "./utils/filePreview";

export function FilePreview({ file, style }) {
  const { preview, fileType } = useFilePreview(file);

  if (!file) {
    return null;
  }

  const previewStyle = {
    maxWidth: "100%",
    maxHeight: "300px",
    objectFit: "contain",
    ...style,
  };

  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "8px",
    padding: "16px",
    border: "1px solid #e0e0e0",
    borderRadius: "8px",
    backgroundColor: "#f9f9f9",
  };

  const fileNameStyle = {
    fontSize: "14px",
    color: "#666",
    wordBreak: "break-all",
    textAlign: "center",
  };

  const fileSizeStyle = {
    fontSize: "12px",
    color: "#999",
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  return (
    <div style={containerStyle}>
      {isImageFile(fileType) && preview && (
        <img src={preview} alt={file.name} style={previewStyle} />
      )}
      {isPdfFile(fileType) && preview && (
        <iframe
          src={preview}
          title={file.name}
          style={{
            width: "100%",
            height: "400px",
            border: "none",
            ...style,
          }}
        />
      )}
      {!isImageFile(fileType) && !isPdfFile(fileType) && (
        <div style={{ padding: "20px", textAlign: "center" }}>
          <div style={{ fontSize: "48px", marginBottom: "8px" }}>📄</div>
          <div style={fileNameStyle}>{file.name}</div>
        </div>
      )}
      <div style={fileNameStyle}>{file.name}</div>
      <div style={fileSizeStyle}>{formatFileSize(file.size)}</div>
    </div>
  );
}

export function FilePreviewList({ files, style }) {
  if (!files || files.length === 0) {
    return null;
  }

  const listStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "16px",
    marginTop: "16px",
    ...style,
  };

  return (
    <div style={listStyle}>
      {files.map((file, index) => (
        <FilePreview key={`${file.name}-${index}`} file={file} />
      ))}
    </div>
  );
}

FilePreview.propTypes = {
  file: PropTypes.object,
  style: PropTypes.object,
};

FilePreviewList.propTypes = {
  files: PropTypes.array,
  style: PropTypes.object,
};
