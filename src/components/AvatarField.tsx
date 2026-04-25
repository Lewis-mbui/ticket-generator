import { useRef, useState } from "react";

const AvatarField = () => {
  const MAX_SIZE = 500 * 1024;
  const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/jpg"];

  const [hasPreview, setHasPreview] = useState(false);
  const hasError = false;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);

  const validateFile = (file: File) => {
    const { type, size } = file;

    if (!ALLOWED_TYPES.includes(type)) {
      console.log("wrong type", type);
    } else if (size > MAX_SIZE) {
      console.log("too large");
    } else {
      const imageLink = URL.createObjectURL(file);
      showImage(imageLink);
      setHasPreview(true);
    }
  };

  const showImage = (imageStr: string) => {
    if (imageContainerRef.current) {
      const img = document.createElement("img");
      img.src = imageStr;
      imageContainerRef.current.innerHTML = "";
      imageContainerRef.current.appendChild(img);
    } else return;
  };

  const hideImage = () => {
    if (imageContainerRef.current) {
      imageContainerRef.current.innerHTML = "";
      setHasPreview(false);
    } else return;
  };

  const handleClick = () => {
    if (fileInputRef.current && !hasPreview) fileInputRef.current.click();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { files } = e.target;

    if (!files) return;
    validateFile(files[0]);
  };

  const handleChangeImage = () => {
    if (fileInputRef.current) fileInputRef.current.click();
  };

  return (
    <div onClick={handleClick} className="form-group">
      <label htmlFor="" className="form-label">
        Upload Avatar
      </label>
      <div className="drop-area" tabIndex={0}>
        <input
          ref={fileInputRef}
          type="file"
          id="avatar"
          className="visually-hidden"
          onChange={handleChange}
          hidden
        />
        <div ref={imageContainerRef} className="image-container"></div>
        {!hasPreview && (
          <p className="drop-area__text">Drag and drop or click to upload</p>
        )}

        {hasPreview && (
          <button
            onClick={() => hideImage()}
            className="avatar-action"
            type="button"
          >
            Remove image
          </button>
        )}
        {hasPreview && (
          <button
            onClick={handleChangeImage}
            className="avatar-action"
            type="button"
          >
            Change image
          </button>
        )}
      </div>
      <p className="info-text">
        Upload your photo (JPG or PNG, max size: 500KB).
      </p>
      {hasError && (
        <p className="error-text">
          File too large. Please upload a photo under 500KB.
        </p>
      )}
    </div>
  );
};

export default AvatarField;
