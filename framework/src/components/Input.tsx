interface InputProps {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  autoComplete?: string;
}

export function Input({ id, label, type = 'text', value, onChange, error, autoComplete }: InputProps) {
  return (
    <div className="field">
      <label htmlFor={id} className="field__label">{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="field__input"
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={`${id}Error`}
        autoComplete={autoComplete}
      />
      <span id={`${id}Error`} className="field__error" role="alert" aria-live="polite">
        {error}
      </span>
    </div>
  );
}
