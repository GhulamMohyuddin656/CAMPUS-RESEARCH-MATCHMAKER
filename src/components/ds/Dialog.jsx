import Button from './Button.jsx';

/** Design System "Dialog": Cancel / Confirm (Confirm becomes red when destructive). */
export default function Dialog({ title, children, cancelLabel = 'Cancel', confirmLabel = 'Confirm', onCancel, onConfirm }) {
  return (
    <div className="absolute inset-0 z-30 flex items-end bg-ds-ink/40 p-6" role="presentation">
      <div role="dialog" aria-modal="true" aria-labelledby="dlg-title" className="w-full rounded-r16 bg-surface p-6">
        <h2 id="dlg-title" className="text-center text-xl font-semibold text-ds-ink">{title}</h2>
        <p className="mt-3 text-center text-base text-ds-muted">{children}</p>
        <div className="mt-6 flex gap-3">
          <Button variant="secondary" onClick={onCancel}>{cancelLabel}</Button>
          <Button onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </div>
    </div>
  );
}
