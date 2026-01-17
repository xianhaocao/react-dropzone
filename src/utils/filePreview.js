import { useEffect, useState } from "react";

export function useFilePreview(file) {
  const [preview, setPreview] = useState(null);
  const [fileType, setFileType] = useState(null);

  useEffect(() => {
    if (!file) {
      setPreview(null);
      setFileType(null);
      return;
    }

    const fileType = file.type || "";
    setFileType(fileType);

    if (fileType.startsWith("image/")) {
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);

      return () => {
        URL.revokeObjectURL(objectUrl);
      };
    } else if (fileType === "application/pdf") {
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);

      return () => {
        URL.revokeObjectURL(objectUrl);
      };
    } else {
      setPreview(null);
    }
  }, [file]);

  return { preview, fileType };
}

export function isImageFile(fileType) {
  return Boolean(fileType && fileType.startsWith("image/"));
}

export function isPdfFile(fileType) {
  return fileType === "application/pdf";
}

export function canPreview(fileType) {
  return isImageFile(fileType) || isPdfFile(fileType);
}
