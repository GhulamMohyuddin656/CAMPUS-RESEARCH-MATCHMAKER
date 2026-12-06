import { CloudOff } from 'lucide-react';
import Button from './Button.jsx';

const DARK = '!bg-[#1B4D9C] !text-white active:!bg-[#163E7D]';
export const DarkButton = (p) => <Button {...p} className={`${p.disabled ? '' : DARK} ${p.className ?? ''}`} />;

export default function ErrorState({ title, text, onRetry, onBack }) {
  return (
    <div className="flex flex-col items-center px-6 pt-16 text-center">
      <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#FDECEC]"><CloudOff size={56} className="text-danger" aria-hidden="true" /></div>
      <h2 className="mt-8 text-xl font-bold text-ds-ink">{title}</h2>
      <p className="mt-2 text-base text-ds-muted">{text}</p>
      <div className="mt-8 flex w-full flex-col gap-3">
        <DarkButton onClick={onRetry}>Try again</DarkButton>
        <Button variant="secondary" onClick={onBack} className="!border-[#1B4D9C] !text-[#1B4D9C]">Go back</Button>
      </div>
    </div>
  );
}
