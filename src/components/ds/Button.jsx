import { Loader2 } from 'lucide-react';

const base =
  'h-12 w-full rounded-r12 text-base font-semibold flex items-center justify-center gap-2 transition-colors select-none';

const styles = {
  primary: { on: 'bg-ds-primary text-white active:bg-ds-primary-dark', off: 'bg-ds-disabled text-ds-muted' },
  secondary: {
    on: 'bg-surface border-[1.5px] border-ds-primary text-ds-primary active:bg-ds-background',
    off: 'bg-surface border border-ds-line text-ds-muted',
  },
  text: { on: 'text-ds-primary active:bg-ds-background', off: 'text-ds-muted' },
};

/** Design System "Button": Type = primary | secondary | text, State = default | disabled | loading (pressed = :active). */
export default function Button({ variant = 'primary', loading = false, disabled = false, children, className = '', ...rest }) {
  const s = styles[variant];
  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading}
      className={`${base} ${disabled && !loading ? s.off : s.on} ${className}`}
      {...rest}
    >
      {loading ? (<><Loader2 size={18} className="animate-spin" aria-hidden="true" /> Please wait</>) : children}
    </button>
  );
}
