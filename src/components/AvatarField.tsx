import avatarImage from "../assets/images/image-avatar.jpg";
import uploadIcon from "../assets/images/icon-upload.svg";
import { useRef } from "react";

const AvatarField = () => {
  const hasPreview = false;
  const hasError = false;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    console.log("file input clicked");
    if (fileInputRef.current) {
      console.log("file-input found");
      const fileInput = fileInputRef.current;
      fileInput.click();
    }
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
          hidden
        />
        <div className="image-container">
          {/* <img src={avatarImage} alt="" /> */}
        </div>
        {!hasPreview && (
          <p className="drop-area__text">Drag and drop or click to upload</p>
        )}

        {hasPreview && (
          <button className="avatar-action" type="button">
            Remove image
          </button>
        )}
        {hasPreview && (
          <button className="avatar-action" type="button">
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
