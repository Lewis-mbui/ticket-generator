import uploadIcon from ".././assets/images/icon-upload.svg";
import avatarImage from ".././assets/images/image-avatar.jpg";
import AvatarField from "./AvatarField";

const FormDisplay = () => {
  return (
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
        <AvatarField />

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
  );
};

export default FormDisplay;
