export type FieldType = "text" | "email";
export type FieldIdType = "fullName" | "email" | "userName";

export interface Field {
  placeholder: string;
  label: string;
  id: FieldIdType;
  type: FieldType;
}

const fields: Field[] = [
  {
    placeholder: "",
    label: "Full Name",
    id: "fullName",
    type: "text",
  },
  {
    placeholder: "example@email.com",
    label: "Email Address",
    id: "email",
    type: "email",
  },
  {
    placeholder: "@yourusername",
    label: "Github Username",
    id: "userName",
    type: "text",
  },
];

export default fields;
