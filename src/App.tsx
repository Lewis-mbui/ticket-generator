import uploadIcon from "./assets/images/icon-upload.svg";
import avatarImage from "./assets/images/image-avatar.jpg";

function App() {
  return (
    <>
      <form
        onSubmit={(e) => e.preventDefault()}
        noValidate
        autoComplete="off"
        className="registration-form"
      >
        <div className="form-group">
          <label htmlFor="" className="form-label">
            Upload Avatar
          </label>
          <div className="drop-area">
            <input type="file" id="avatar" className="visually-hidden" />

            {/* <div className="drop-area__prompt">
              <div className="image-container upload">
                <img src={uploadIcon} alt="" />
              </div>
              <p className="drop-area__text">
                Drag and drop or click to upload
              </p>
            </div> */}
            <div className="drop-area__preview">
              <div className="image-container">
                <img src={avatarImage} alt="" />
              </div>
              <button className="avatar-action">Remove image</button>
              <button className="avatar-action">Change image</button>
            </div>
          </div>
          <p className="info-text">
            Upload your photo (JPG or PNG, max size: 500KB).
          </p>
          <p className="error-text">
            File too large. Please upload a photo under 500KB.
          </p>
        </div>

        <div className="form-group">
          <label htmlFor="fullName">Full Name</label>
          <input type="text" id="fullName" className="primary-input" />
          <p className="error-text">Please enter your name</p>
        </div>
      </form>
    </>
  );
}

export default App;
