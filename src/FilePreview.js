import React from "react";
import PropTypes from "prop-types";
import {
  PreviewType,
  getPreviewComponentProps,
  revokeObjectURL,
} from "./utils/index.js";

const defaultStyles = {
  container: {
    display: "inline-flex",
    borderRadius: 2,
    border: "1px solid #eaeaea",
    marginBottom: 8,
    marginRight: 8,
    width: 100,
    height: 100,
    padding: 4,
    boxSizing: "border-box",
  },
  inner: {
    display: "flex",
    minWidth: 0,
    overflow: "hidden",
    width: "100%",
    height: "100%",
  },
  image: {
    display: "block",
    width: "auto",
    height: "100%",
    objectFit: "cover",
  },
  pdf: {
    width: "100%",
    height: "100%",
    border: "none",
  },
  video: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  audio: {
    width: "100%",
    alignSelf: "center",
  },
  text: {
    width: "100%",
    height: "100%",
    border: "none",
  },
  fallback: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%",
    fontSize: 12,
    color: "#666",
  },
};

export function FilePreview({
  preview,
  onLoad,
  style = {},
  showFileName = false,
  className,
  ...rest
}) {
  const props = getPreviewComponentProps(preview);

  const handleLoad = () => {
    if (preview && preview.preview) {
      revokeObjectURL(preview.preview);
    }
    if (onLoad) {
      onLoad();
    }
  };

  if (!preview || !props) {
    return (
      <div
        className={className}
        style={{ ...defaultStyles.container, ...style.container }}
        {...rest}
      >
        <div style={{ ...defaultStyles.inner, ...style.inner }}>
          <div style={{ ...defaultStyles.fallback, ...style.fallback }}>
            {preview?.name || "No preview"}
          </div>
        </div>
      </div>
    );
  }

  const renderPreview = () => {
    switch (preview.type) {
      case PreviewType.Image:
        return (
          <img
            src={props.src}
            alt={props.alt}
            title={props.title}
            style={{ ...defaultStyles.image, ...style.image }}
            onLoad={handleLoad}
          />
        );
      case PreviewType.Pdf:
        return (
          <iframe
            src={props.src}
            title={props.title}
            style={{ ...defaultStyles.pdf, ...style.pdf }}
          />
        );
      case PreviewType.Video:
        return (
          <video
            src={props.src}
            title={props.title}
            style={{ ...defaultStyles.video, ...style.video }}
            controls={props.controls}
            onLoadedData={handleLoad}
          />
        );
      case PreviewType.Audio:
        return (
          <audio
            src={props.src}
            title={props.title}
            style={{ ...defaultStyles.audio, ...style.audio }}
            controls={props.controls}
            onLoadedData={handleLoad}
          />
        );
      case PreviewType.Text:
        return (
          <iframe
            src={props.src}
            title={props.title}
            style={{ ...defaultStyles.text, ...style.text }}
          />
        );
      default:
        return (
          <div style={{ ...defaultStyles.fallback, ...style.fallback }}>
            {preview.name}
          </div>
        );
    }
  };

  return (
    <div
      className={className}
      style={{ ...defaultStyles.container, ...style.container }}
      {...rest}
    >
      <div style={{ ...defaultStyles.inner, ...style.inner }}>
        {renderPreview()}
      </div>
      {showFileName && (
        <div style={{ fontSize: 10, marginTop: 4, wordBreak: "break-all" }}>
          {preview.name}
        </div>
      )}
    </div>
  );
}

FilePreview.propTypes = {
  preview: PropTypes.shape({
    file: PropTypes.object.isRequired,
    preview: PropTypes.string.isRequired,
    type: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    size: PropTypes.number.isRequired,
    mimeType: PropTypes.string.isRequired,
  }),
  onLoad: PropTypes.func,
  style: PropTypes.shape({
    container: PropTypes.object,
    inner: PropTypes.object,
    image: PropTypes.object,
    pdf: PropTypes.object,
    video: PropTypes.object,
    audio: PropTypes.object,
    text: PropTypes.object,
    fallback: PropTypes.object,
  }),
  showFileName: PropTypes.bool,
  className: PropTypes.string,
};

export function FilePreviewList({
  previews,
  style = {},
  containerStyle,
  showFileNames = false,
  className,
  ...rest
}) {
  const defaultContainerStyle = {
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 16,
  };

  if (!previews || previews.length === 0) {
    return null;
  }

  return (
    <aside
      className={className}
      style={{ ...defaultContainerStyle, ...containerStyle }}
    >
      {previews.map((preview, index) => (
        <FilePreview
          key={preview.preview + index}
          preview={preview}
          style={style}
          showFileName={showFileNames}
          {...rest}
        />
      ))}
    </aside>
  );
}

FilePreviewList.propTypes = {
  previews: PropTypes.arrayOf(
    PropTypes.shape({
      file: PropTypes.object.isRequired,
      preview: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      size: PropTypes.number.isRequired,
      mimeType: PropTypes.string.isRequired,
    })
  ).isRequired,
  style: PropTypes.shape({
    container: PropTypes.object,
    inner: PropTypes.object,
    image: PropTypes.object,
    pdf: PropTypes.object,
    video: PropTypes.object,
    audio: PropTypes.object,
    text: PropTypes.object,
    fallback: PropTypes.object,
  }),
  containerStyle: PropTypes.object,
  showFileNames: PropTypes.bool,
  className: PropTypes.string,
};
