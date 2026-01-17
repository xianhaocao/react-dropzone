import { useState, useCallback, useEffect } from 'react';

const isImage = (file) => file.type.startsWith('image/');
const isPDF = (file) => file.type === 'application/pdf';
const isVideo = (file) => file.type.startsWith('video/');
const isAudio = (file) => file.type.startsWith('audio/');

export const getFileType = (file) => {
  if (isImage(file)) return 'image';
  if (isPDF(file)) return 'pdf';
  if (isVideo(file)) return 'video';
  if (isAudio(file)) return 'audio';
  return 'other';
};

export const useFilePreviews = (initialFiles = []) => {
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState(new Map());
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState(new Map());

  const generatePreview = useCallback(async (file) => {
    try {
      const fileType = getFileType(file);

      if (fileType === 'image') {
        return await generateImagePreview(file);
      } else if (fileType === 'pdf') {
        return await generatePDFPreview(file);
      } else if (fileType === 'video') {
        return await generateVideoPreview(file);
      } else if (fileType === 'audio') {
        return await generateAudioPreview(file);
      }

      return null;
    } catch (error) {
      console.error(`Failed to generate preview for ${file.name}:`, error);
      return null;
    }
  }, []);

  const generateImagePreview = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (e) => {
        resolve({
          type: 'image',
          url: e.target.result,
          width: 0,
          height: 0
        });
      };

      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const generatePDFPreview = (file) => {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(file);
      resolve({
        type: 'pdf',
        url: url,
        page: 1
      });
    });
  };

  const generateVideoPreview = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (e) => {
        resolve({
          type: 'video',
          url: e.target.result,
          thumbnail: null,
          duration: 0
        });
      };

      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const generateAudioPreview = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (e) => {
        resolve({
          type: 'audio',
          url: e.target.result,
          duration: 0
        });
      };

      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const addFiles = useCallback(async (newFiles) => {
    setLoading(true);
    setErrors(new Map());

    const filesWithIds = newFiles.map((file, index) => ({
      ...file,
      id: `${file.name}-${Date.now()}-${index}`,
      lastModified: Date.now()
    }));

    setFiles(prev => [...prev, ...filesWithIds]);

    const previewPromises = filesWithIds.map(async (file) => {
      try {
        const preview = await generatePreview(file);
        if (preview) {
          setPreviews(prev => new Map([...prev, [file.id, preview]]));
        }
      } catch (error) {
        setErrors(prev => new Map([...prev, [file.id, error]]));
      }
    });

    await Promise.all(previewPromises);
    setLoading(false);
  }, [generatePreview]);

  const removeFile = useCallback((fileId) => {
    setFiles(prev => prev.filter(file => file.id !== fileId));

    const preview = previews.get(fileId);
    if (preview && preview.url) {
      if (preview.url.startsWith('blob:')) {
        URL.revokeObjectURL(preview.url);
      }
    }

    setPreviews(prev => {
      const newPreviews = new Map([...prev]);
      newPreviews.delete(fileId);
      return newPreviews;
    });

    setErrors(prev => {
      const newErrors = new Map([...prev]);
      newErrors.delete(fileId);
      return newErrors;
    });
  }, [previews]);

  const clearFiles = useCallback(() => {
    previews.forEach((preview, fileId) => {
      if (preview && preview.url && preview.url.startsWith('blob:')) {
        URL.revokeObjectURL(preview.url);
      }
    });

    setFiles([]);
    setPreviews(new Map());
    setErrors(new Map());
  }, [previews]);

  useEffect(() => {
    if (initialFiles.length > 0) {
      addFiles(initialFiles);
    }
  }, []);

  useEffect(() => {
    return () => {
      previews.forEach((preview, fileId) => {
        if (preview && preview.url && preview.url.startsWith('blob:')) {
          URL.revokeObjectURL(preview.url);
        }
      });
    };
  }, []);

  return {
    files,
    previews,
    loading,
    errors,
    addFiles,
    removeFile,
    clearFiles,
    getFileType
  };
};

export default useFilePreviews;
