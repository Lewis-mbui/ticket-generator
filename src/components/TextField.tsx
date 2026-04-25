import type { FieldIdType, FieldType } from "../data/fields";
import type { FormData, Touched, FormError } from "../App";

interface Props {
  id: FieldIdType;
  type: FieldType;
  label: string;
  placeholder: string;
  values: FormData;
  touchedFields: Touched;
  errors: FormError;
  onChange: (value: string, id: string) => void;
  onBlur: (id: string) => void;
}

const TextField = ({
  id,
  type,
  label,
  placeholder,
  values,
  touchedFields,
  errors,
  onChange,
  onBlur,
}: Props) => {
  const error = errors[id];
  const value = values[id];
  const isTouched = touchedFields[id] ? true : false;
  const errorClass = isTouched && error ? "error" : "";

  return (
    <div className={`form-group ${errorClass}`}>
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <input
        placeholder={placeholder}
        type={type}
        id={id}
        className="primary-input"
        value={value}
        onChange={(e) => onChange(e.target.value, id)}
        onBlur={() => onBlur(id)}
      />
      {error && isTouched && <p className="error-text">{error}</p>}
    </div>
  );
};

export default TextField;
