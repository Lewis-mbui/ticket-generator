import type { FormError } from "../App";
import fields from "../data/fields";
import AvatarField from "./AvatarField";
import TextField from "./TextField";

interface Props {
  onUploadError: (message: string) => void;
  onUploadSuccess: (fileUrl: string) => void;
  onRemoveAvatar: () => void;
  avatarUrl: string;
  errors: FormError;
}

const FormDisplay = ({
  onUploadError,
  onUploadSuccess,
  errors,
  avatarUrl,
  onRemoveAvatar,
}: Props) => {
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
        <AvatarField
          avatarUrl={avatarUrl}
          onRemoveAvatar={onRemoveAvatar}
          onUploadError={onUploadError}
          onUploadSuccess={onUploadSuccess}
          errors={errors}
        />

        {fields.map((field) => (
          <TextField
            key={field.id}
            id={field.id}
            type={field.type}
            label={field.label}
            placeholder={field.placeholder}
          />
        ))}
        <button className="btn btn--primary">Generate My Ticket</button>
      </form>
    </main>
  );
};

export default FormDisplay;
