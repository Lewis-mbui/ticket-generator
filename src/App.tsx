import uploadIcon from "./assets/images/icon-upload.svg";
import avatarImage from "./assets/images/image-avatar.jpg";
import headerLogo from "./assets/images/logo-full.svg";

function App() {
  return (
    <div className="app">
      <div className="header">
        <a href="/">
          <img className="header__logo" src={headerLogo} alt="" />
        </a>
      </div>
      <main>
        <h1 className="title">Your Journey to Coding Conf 2025 Starts Here!</h1>
        <p className="intro">
          Secure your spot at next year's biggest coding conference.
        </p>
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
            <div className="drop-area" tabIndex={0}>
              <input
                type="file"
                id="avatar"
                className="visually-hidden"
                hidden
              />

              <div className="drop-area__prompt">
                <div className="image-container upload">
                  <img src={uploadIcon} alt="" />
                </div>
                <p className="drop-area__text">
                  Drag and drop or click to upload
                </p>
              </div>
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

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" className="primary-input" />
            <p className="error-text">Please enter your name</p>
          </div>

          <div className="form-group">
            <label htmlFor="username">GitHub Username</label>
            <input type="text" id="username" className="primary-input" />
            <p className="error-text">Please enter your name</p>
          </div>
          <button className="btn btn--primary">Generate My Ticket</button>
        </form>
      </main>
    </div>
  );
}

export default App;
