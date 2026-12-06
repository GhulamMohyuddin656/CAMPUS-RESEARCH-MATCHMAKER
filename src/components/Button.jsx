import { Loader2 } from 'lucide-react';

const base =
  'h-12 w-full rounded-r12 text-base font-semibold flex items-center justify-center gap-2 transition-colors select-none';

const styles = {
  primary: { on: 'bg-primary text-white active:bg-primary-dark', off: 'bg-disabled text-muted' },
  secondary: {
    on: 'bg-surface border-[1.5px] border-primary text-primary active:bg-background',
    off: 'bg-surface border border-line text-muted',
  },
  text: { on: 'text-primary active:bg-background', off: 'text-muted' },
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
