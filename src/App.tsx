import { useState } from "react";
import headerLogo from "./assets/images/logo-full.svg";
import FormDisplay from "./components/FormDisplay";
import TicketPreview from "./components/TicketPreview";

interface FormData {
  avatar: string;
  fullName: string;
  email: string;
  username: string;
}

export type FormError = Partial<FormData>;

function App() {
  const isSubmitted = false;
  const [values, setValues] = useState<FormData>({
    avatar: "",
    fullName: "",
    email: "",
    username: "",
  } as FormData);
  const [error, setError] = useState<FormError>({});

  return (
    <div className="app">
      <div className="header">
        <a href="/">
          <img className="header__logo" src={headerLogo} alt="" />
        </a>
      </div>

      {!isSubmitted && (
        <FormDisplay
          onUploadSuccess={(fileUrl) => {
            setValues({ ...values, avatar: fileUrl });
            setError({ ...error, avatar: "" });
          }}
          onUploadError={(errMessage) =>
            setError({ ...error, avatar: errMessage })
          }
          errors={error}
          avatarUrl={values.avatar}
          onRemoveAvatar={() => {
            setValues({ ...values, avatar: "" });
            setError({ ...error, avatar: "" });
          }}
        />
      )}
      {isSubmitted && <TicketPreview />}
    </div>
  );
}

export default App;
