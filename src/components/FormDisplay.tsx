import fields from "../data/fields";
import AvatarField from "./AvatarField";
import TextField from "./TextField";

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
