type FormFieldProps = {
  id: string;
  label: string;
  type?: string;
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
  autoComplete?: string;
  error?: string;
  onValueChange?: (id: string) => void;
};

/** Label + input/textarea + accessible error text, in one reusable piece. */
export default function FormField({
  id,
  label,
  type = "text",
  multiline = false,
  rows,
  placeholder,
  autoComplete,
  error,
  onValueChange,
}: FormFieldProps) {
  const errorId = `${id}-error`;
  const shared = {
    id,
    name: id,
    placeholder,
    autoComplete,
    required: true,
    onChange: () => onValueChange?.(id),
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
  } as const;

  return (
    <div className="contact-field">
      <label htmlFor={id}>{label}</label>

      {multiline ? (
        <textarea {...shared} rows={rows} />
      ) : (
        <input {...shared} type={type} />
      )}

      {error && (
        <p className="contact-error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}
