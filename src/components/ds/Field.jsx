import { AlertTriangle } from 'lucide-react';

/** Design System "Input": default | focused | filled | error | disabled. Label above, error text below. */
export default function Field({ id, label, type = 'text', value, onChange, onBlur, placeholder, error, disabled, focusLook, right, ...rest }) {
  const border = error ? 'border-[1.5px] border-danger' : focusLook ? 'border-2 border-ds-primary' : 'border border-ds-line';
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[13px] font-medium text-ds-ink">{label}</label>
      <div className={`flex h-12 items-center rounded-r12 px-4 focus-within:border-2 focus-within:border-ds-primary ${disabled ? 'bg-ds-disabled' : 'bg-surface'} ${border}`}>
        <input
          id={id}
          type={type}
          value={value}
          disabled={disabled}
          placeholder={placeholder}
          onChange={(e) => onChange?.(e.target.value)}
          onBlur={onBlur}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          className="h-full w-full bg-transparent text-base text-ds-ink outline-none placeholder:text-ds-muted disabled:text-ds-muted"
          {...rest}
        />
        {right}
      </div>
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-2 flex items-start gap-1 text-[13px] text-danger">
          <AlertTriangle size={14} className="mt-[2px] shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
