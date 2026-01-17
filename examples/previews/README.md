Starting with version 7.0.0, the `{preview}` property generation on the [File](https://developer.mozilla.org/en-US/docs/Web/API/File) objects and the `{disablePreview}` property on the `<Dropzone>` have been removed.

If you need the `{preview}`, it can be easily achieved in the `onDrop()` callback:

```jsx harmony
import React, {useEffect, useState} from 'react';
import {useDropzone} from 'react-dropzone';

const thumbsContainer = {
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'wrap',
  marginTop: 16
};

const thumb = {
  display: 'inline-flex',
  borderRadius: 2,
  border: '1px solid #eaeaea',
  marginBottom: 8,
  marginRight: 8,
  width: 100,
  height: 100,
  padding: 4,
  boxSizing: 'border-box'
};

const thumbInner = {
  display: 'flex',
  minWidth: 0,
  overflow: 'hidden'
};

const img = {
  display: 'block',
  width: 'auto',
  height: '100%'
};


function Previews(props) {
  const [files, setFiles] = useState([]);
  const {getRootProps, getInputProps, getFilePreviewUrl} = useDropzone({
    accept: {
      'image/*': []
    },
    onDrop: acceptedFiles => {
      setFiles(acceptedFiles);
    }
  });
  
  const thumbs = files.map(file => (
    <div style={thumb} key={file.name}>
      <div style={thumbInner}>
        <img
          src={getFilePreviewUrl(file)}
          style={img}
        />
      </div>
    </div>
  ));

  return (
    <section className="container">
      <div {...getRootProps({className: 'dropzone'})}>
        <input {...getInputProps()} />
        <p>Drag 'n' drop some files here, or click to select files</p>
      </div>
      <aside style={thumbsContainer}>
        {thumbs}
      </aside>
    </section>
  );
}

<Previews />
```

## File Preview API

React Dropzone provides a `getFilePreviewUrl` function that can be used to generate a URL for previewing files. This function takes a [File](https://developer.mozilla.org/en-US/docs/Web/API/File) object and returns a [Blob URL](https://developer.mozilla.org/en-US/docs/Web/API/URL/createObjectURL) that can be used as the `src` attribute for images or other file types that can be previewed in the browser.

### Example Usage

```jsx harmony
import React, {useState} from 'react';
import {useDropzone} from 'react-dropzone';

function FilePreview() {
  const [file, setFile] = useState(null);
  const {getRootProps, getInputProps, getFilePreviewUrl} = useDropzone({
    onDrop: acceptedFiles => {
      setFile(acceptedFiles[0]);
    }
  });

  return (
    <div {...getRootProps()}>
      <input {...getInputProps()} />
      <p>Drag 'n' drop a file here, or click to select a file</p>
      {file && (
        <div>
          <h3>Preview:</h3>
          <img src={getFilePreviewUrl(file)} alt={file.name} />
        </div>
      )}
    </div>
  );
}
```

### Important Notes

- The `getFilePreviewUrl` function only accepts [File](https://developer.mozilla.org/en-US/docs/Web/API/File) objects. Passing any other type will throw an error.
- The returned Blob URL should be revoked when it is no longer needed to avoid memory leaks. React Dropzone does not automatically revoke the URL for you.
- Not all file types can be previewed in the browser. Common previewable file types include images (JPEG, PNG, GIF, etc.), PDF files, and some video formats.
