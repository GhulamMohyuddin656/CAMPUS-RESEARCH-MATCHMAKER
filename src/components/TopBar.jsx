import { ArrowLeft } from 'lucide-react';

/** Design System "Top Bar": title only, or with back arrow. */
export default function TopBar({ title, onBack }) {
  return (
    <header className="relative flex h-14 items-center border-b border-line bg-surface px-4">
      {onBack && (
        <button type="button" onClick={onBack} aria-label="Back" className="flex h-11 w-11 items-center justify-center rounded-r8 text-ink">
          <ArrowLeft size={24} />
        </button>
      )}
      <h1 className="absolute left-1/2 -translate-x-1/2 text-xl font-semibold text-ink">{title}</h1>
    </header>
  );
}
