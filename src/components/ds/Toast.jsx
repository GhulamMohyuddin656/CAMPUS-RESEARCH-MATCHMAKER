import { CheckCircle2, XCircle } from 'lucide-react';

/** Design System "Toast": type = success | error. */
export default function Toast({ type = 'error', children }) {
  const Icon = type === 'success' ? CheckCircle2 : XCircle;
  return (
    <div role="status" className={`absolute left-3 right-3 top-3 z-20 flex items-center gap-3 rounded-r12 p-4 text-base text-white ${type === 'success' ? 'bg-ds-success' : 'bg-danger'}`}>
      <Icon size={24} className="shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}
