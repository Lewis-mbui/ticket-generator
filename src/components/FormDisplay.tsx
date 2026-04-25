import type { FormError, FormData, Touched } from "../App";
import fields from "../data/fields";
import AvatarField from "./AvatarField";
import TextField from "./TextField";

interface Props {
  avatarUrl: string;
  errors: FormError;
  values: FormData;
  touchedFields: Touched;
  onUploadError: (message: string) => void;
  onUploadSuccess: (fileUrl: string) => void;
  onRemoveAvatar: () => void;
  onChange: (value: string, id: string) => void;
  onBlur: (id: string) => void;
  onSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
}

const FormDisplay = ({
  errors,
  avatarUrl,
  values,
  touchedFields,
  onUploadError,
  onUploadSuccess,
  onRemoveAvatar,
  onChange,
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
          onRemoveAvatar={onRemoveAvatar}
          onUploadError={onUploadError}
          onUploadSuccess={onUploadSuccess}
          avatarUrl={avatarUrl}
          errors={errors}
          touchedFields={touchedFields}
        />

        {fields.map((field) => (
          <TextField
            onBlur={onBlur}
            onChange={onChange}
            values={values}
            key={field.id}
            id={field.id}
            type={field.type}
            label={field.label}
            placeholder={field.placeholder}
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
