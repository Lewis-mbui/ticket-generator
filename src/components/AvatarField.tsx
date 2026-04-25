import { useRef } from "react";
import type { FormError, Touched } from "../App";

interface Props {
  onUploadError: (message: string) => void;
  onUploadSuccess: (fileUrl: string) => void;
  onRemoveAvatar: () => void;
  avatarUrl: string;
  errors: FormError;
  touchedFields: Touched;
  onBlur: (id: string) => void;
}

const AvatarField = ({
  onUploadError,
  onUploadSuccess,
  errors,
  avatarUrl,
  onRemoveAvatar,
  touchedFields,
  onBlur,
}: Props) => {
  const MAX_SIZE = 500 * 1024;
  const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/jpg"];

  const hasPreview = avatarUrl ? true : false;
  const error = errors.avatar;
  const id = "avatar";
  const isTouched = touchedFields.avatar;
  // console.log("has avatar preview: ", hasPreview);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const dropAreaRef = useRef<HTMLDivElement>(null);

  const validateFile = (file: File) => {
    const { type, size } = file;

    if (!ALLOWED_TYPES.includes(type)) {
      console.log("wrong type", type);
      hideImage();
      onUploadError("Photo must be JPG or PNG format");
    } else if (size > MAX_SIZE) {
      console.log("too large");
      hideImage();
      onUploadError("File too large. Please upload a photo under 500KB");
    } else {
      const imageLink = URL.createObjectURL(file);
      showImage(imageLink);
      onUploadSuccess(imageLink);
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
      onRemoveAvatar();
    } else return;
  };

  const handleClick = () => {
    if (fileInputRef.current && !hasPreview) fileInputRef.current.click();
    // onBlur(id);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { files } = e.target;

    if (!files) return;
    validateFile(files[0]);
  };

  const handleChangeImage = () => {
    if (fileInputRef.current) fileInputRef.current.click();
  };

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    dropAreaRef.current?.classList.add("drag-over");
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    dropAreaRef.current?.classList.remove("drag-over");
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    onBlur(id);
    dropAreaRef.current?.classList.remove("drag-over");

    const files = [...e.dataTransfer.files];
    if (files.length) validateFile(files[0]);
    else return;
  };

  return (
    <div className="form-group">
      <label htmlFor="" className="form-label">
        Upload Avatar
      </label>
      <div
        ref={dropAreaRef}
        onDragOver={handleDrag}
        onDragEnter={handleDrag}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
        className="drop-area"
        onBlur={() => onBlur(id)}
        tabIndex={0}
      >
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
      {!error && (
        <p className="info-text">
          Upload your photo (JPG or PNG, max size: 500KB).
        </p>
      )}
      {error && isTouched && <p className="error-text">{error}</p>}
    </div>
  );
};

export default AvatarField;
