import avatarImage from "../assets/images/image-avatar.jpg";
import uploadIcon from "../assets/images/icon-upload.svg";

const AvatarField = () => {
  const hasPreview = false;
  const hasError = false;

  return (
    <div className="form-group">
      <label htmlFor="" className="form-label">
        Upload Avatar
      </label>
      <div className="drop-area" tabIndex={0}>
        <input type="file" id="avatar" className="visually-hidden" hidden />

        {!hasPreview && (
          <div className="drop-area__prompt">
            <div className="image-container upload">
              <img src={uploadIcon} alt="" />
            </div>
            <p className="drop-area__text">Drag and drop or click to upload</p>
          </div>
        )}
        {hasPreview && (
          <div className="drop-area__preview">
            <div className="image-container">
              <img src={avatarImage} alt="" />
            </div>
            <button className="avatar-action" type="button">
              Remove image
            </button>
            <button className="avatar-action" type="button">
              Change image
            </button>
          </div>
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
