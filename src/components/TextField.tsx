import type { FieldIdType, FieldType } from "../data/fields";

interface Props {
  id: FieldIdType;
  type: FieldType;
  label: string;
  placeholder: string;
}

const TextField = ({ id, type, label, placeholder }: Props) => {
  const hasError = false;

  return (
    <div className="form-group">
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <input
        placeholder={placeholder}
        type={type}
        id={id}
        className="primary-input"
      />
      {hasError && <p className="error-text">Please enter your name</p>}
    </div>
  );
};

export default TextField;
