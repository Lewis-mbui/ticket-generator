import uploadIcon from "./assets/images/icon-upload.svg";
import avatarImage from "./assets/images/image-avatar.jpg";
import headerLogo from "./assets/images/logo-full.svg";
import ticketImage from "./assets/images/pattern-ticket.svg";
import logoMark from "./assets/images/logo-mark.svg";
import githubIcon from "./assets/images/icon-github.svg";
import FormDisplay from "./components/FormDisplay";
import TicketPreview from "./components/TicketPreview";

function App() {
  const isSubmitted = false;

  return (
    <div className="app">
      <div className="header">
        <a href="/">
          <img className="header__logo" src={headerLogo} alt="" />
        </a>
      </div>

      {!isSubmitted && <FormDisplay />}
      {isSubmitted && <TicketPreview />}
      {/* <main>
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
      <div className="ticket-preview">
        <h2 className="ticket__title">
          Congrats, <span className="text-grad">Jonatan</span>{" "}
          <span className="text-grad">Kristof</span>! Your ticket is ready.
        </h2>
        <p className="ticket__text">
          We've emailed your ticket to{" "}
          <span className="color-orange">jonathan@email.com</span> and will send
          updates in the run up to the event.
        </p>

        <div className="ticket">
          <img className="ticket__img" src={ticketImage} alt="" />
          <div className="ticket__info">
            <img src={logoMark} alt="" />
            <h3 className="ticket__label">Coding Conf</h3>
            <p className="ticket__date">Jan 31, 2025 / Austin, TX</p>
          </div>
          <div className="ticket__holder">
            <img src={avatarImage} alt="" />
            <p className="ticket__name">Jonathan Kristof</p>
            <div className="ticket__socials">
              <img className="ticket__icon" src={githubIcon} alt="" />
              <p className="ticket__username">@jonatankristof0101</p>
            </div>
          </div>
          <p className="ticket__id">#01609</p>
        </div>
      </div> */}
    </div>
  );
}

export default App;
