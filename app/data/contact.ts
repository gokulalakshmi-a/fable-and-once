export type ContactFieldConfig = {
  id: "name" | "email" | "message";
  label: string;
  type: "text" | "email" | "textarea";
  placeholder: string;
  autoComplete?: string;
  rows?: number;
};

export const CONTACT_FIELDS: readonly ContactFieldConfig[] = [
  {
    id: "name",
    label: "YOUR NAME",
    type: "text",
    placeholder: "Enter your name",
    autoComplete: "name",
  },
  {
    id: "email",
    label: "EMAIL ADDRESS",
    type: "email",
    placeholder: "Enter your email",
    autoComplete: "email",
  },
  {
    id: "message",
    label: "YOUR MESSAGE",
    type: "textarea",
    placeholder: "Tell us about your idea...",
    rows: 5,
  },
];
