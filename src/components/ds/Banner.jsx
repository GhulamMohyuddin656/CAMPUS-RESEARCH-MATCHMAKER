import { Clock, WifiOff } from 'lucide-react';

/** type = slow (yellow) | offline (dark). */
export default function Banner({ type, children }) {
  const slow = type === 'slow';
  const Icon = slow ? Clock : WifiOff;
  return (
    <div role="status" className={`flex items-center gap-3 px-4 py-3 text-[15px] ${slow ? 'bg-[#FFF3D0] text-[#7A5200]' : 'bg-ds-ink text-white'}`}>
      <Icon size={20} className="shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}
