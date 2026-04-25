import type { FormError, FormData, Touched } from "../App";
import fields from "../data/fields";
import AvatarField from "./AvatarField";
import TextField from "./TextField";

interface Props {
  onUploadError: (message: string) => void;
  onUploadSuccess: (fileUrl: string) => void;
  onRemoveAvatar: () => void;
  onChange: (value: string, id: string) => void;
  avatarUrl: string;
  errors: FormError;
  values: FormData;
  touchedFields: Touched;
  onBlur: (id: string) => void;
  onSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
}

const FormDisplay = ({
  onUploadError,
  onUploadSuccess,
  errors,
  avatarUrl,
  values,
  onRemoveAvatar,
  onChange,
  touchedFields,
  onBlur,
  onSubmit,
}: Props) => {
  return (
    <main>
      <h1 className="title">Your Journey to Coding Conf 2025 Starts Here!</h1>
      <p className="intro">
        Secure your spot at next year's biggest coding conference.
      </p>
      <form
        onSubmit={onSubmit}
        noValidate
        autoComplete="off"
        className="registration-form"
      >
        <AvatarField
          onBlur={onBlur}
          avatarUrl={avatarUrl}
          onRemoveAvatar={onRemoveAvatar}
          onUploadError={onUploadError}
          onUploadSuccess={onUploadSuccess}
          errors={errors}
          touchedFields={touchedFields}
        />

        {fields.map((field) => (
          <TextField
            values={values}
            key={field.id}
            id={field.id}
            type={field.type}
            label={field.label}
            placeholder={field.placeholder}
            onChange={onChange}
            onBlur={onBlur}
            errors={errors}
            touchedFields={touchedFields}
          />
        ))}
        <button className="btn btn--primary">Generate My Ticket</button>
      </form>
    </main>
  );
};

export default FormDisplay;
