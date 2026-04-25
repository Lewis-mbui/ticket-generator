import { useState } from "react";
import headerLogo from "./assets/images/logo-full.svg";
import FormDisplay from "./components/FormDisplay";
import TicketPreview from "./components/TicketPreview";

export interface FormData {
  avatar: string;
  fullName: string;
  email: string;
  userName: string;
}

export interface Touched {
  avatar: boolean | undefined;
  fullName: boolean | undefined;
  email: boolean | undefined;
  userName: boolean | undefined;
}

export type FormError = Partial<FormData>;

function App() {
  const [values, setValues] = useState<FormData>({
    avatar: "",
    fullName: "",
    email: "",
    userName: "",
  } as FormData);
  const [error, setError] = useState<FormError>({});
  const [touched, setTouched] = useState<Touched>({} as Touched);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = (values: FormData) => {
    const err: FormError = {};
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const userRegex = /^@[a-zA-Z0-9]{3,11}$/;

    const { avatar, fullName, email, userName } = values;

    if (!avatar.trim()) {
      err.avatar = "Upload your photo (JPG or PNG, max size: 500KB)";
    }

    if (!fullName.trim()) {
      err.fullName = "Please enter your full name";
    } else if (fullName.length < 3) {
      err.fullName = "Full name can't be less than 3 chars";
    }

    if (!email.trim()) {
      err.email = "Please enter your email";
    } else if (!emailRegex.test(email)) {
      err.email = "Please enter a valid email";
    }

    if (!userName.trim()) {
      err.userName = "Please enter your user name";
    } else if (!userRegex.test(userName)) {
      err.userName =
        "User name should start with @ followed by 3-12 alphanumeric chars";
    }

    return err;
  };

  const handleChange = (value: string, id: string) => {
    const newVals = {
      ...values,
      [id]: value,
    };
    const err = validate(newVals);
    setError(err);
    setValues(newVals);
  };

  const handleBlur = (id: string) => {
    const err = validate(values);
    setTouched({ ...touched, [id]: true });
    setError(err);
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const err = validate(values);
    const allValid = Object.values(err).every((val) => !val);
    console.log("all fields valid: ", allValid);

    const t: Touched = {} as Touched;
    Object.keys(values).forEach((key) => (t[key as keyof Touched] = true));

    if (allValid) setIsSubmitted(true);
    else {
      setError(err);
      setTouched(t);
    }
  };

  // console.log("values: ", values);
  // console.log("error: ", error);
  // console.log("touchedvals: ", touched);

  return (
    <div className="app">
      <div className="header">
        <a href="/">
          <img className="header__logo" src={headerLogo} alt="" />
        </a>
      </div>

      {!isSubmitted && (
        <FormDisplay
          onSubmit={handleSubmit}
          onChange={handleChange}
          onBlur={handleBlur}
          avatarUrl={values.avatar}
          touchedFields={touched}
          values={values}
          errors={error}
          onUploadSuccess={(fileUrl) => {
            setValues({ ...values, avatar: fileUrl });
            setError({ ...error, avatar: "" });
          }}
          onUploadError={(errMessage) =>
            setError({ ...error, avatar: errMessage })
          }
          onRemoveAvatar={() => {
            setValues({ ...values, avatar: "" });
            setError({
              ...error,
              avatar: "Upload your photo (JPG or PNG, max size: 500KB)",
            });
          }}
        />
      )}
      {isSubmitted && <TicketPreview values={values} />}
    </div>
  );
}

export default App;
