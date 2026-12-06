import { useSearchParams } from 'react-router-dom';

/** Demo switch (outside the phone frame) so every Figma state can be shown in the video. */
export default function DemoBar({ states }) {
  const [params, setParams] = useSearchParams();
  const current = params.get('state') || 'default';
  const pick = (s) => setParams(s === 'default' ? {} : { state: s });
  return (
    <div className="w-full max-w-[360px] rounded-r12 bg-surface p-3 text-[13px] shadow">
      <div className="mb-2 font-semibold text-ink">Demo state (not part of the app)</div>
      <div className="flex flex-wrap gap-2">
        {states.map(([key, label]) => (
          <button key={key} type="button" onClick={() => pick(key)} aria-pressed={current === key}
            className={`rounded-full border px-3 py-1 ${current === key ? 'border-primary bg-primary text-white' : 'border-line text-ink'}`}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
