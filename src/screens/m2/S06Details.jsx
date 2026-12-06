import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, CircleCheck, Info, Lock, TriangleAlert } from 'lucide-react';
import Banner from '../../components/ds/Banner.jsx';
import DemoBar from '../../components/ds/DemoBar.jsx';
import ErrorState, { DarkButton } from '../../components/ds/ErrorState.jsx';
import NavBar from '../../components/ds/NavBar.jsx';
import PhoneFrame from '../../components/ds/PhoneFrame.jsx';
import { Bar } from '../../components/ds/Skeleton.jsx';
import { useForcedState, useOffline } from '../../lib/hooks.js';
import { byId, getSaved, mySkills, setSaved } from '../../lib/projects.js';

const STATES = [['default', 'Default (meets skills)'], ['closed', 'Closed'], ['missing', 'Missing skill'], ['error', 'Error'], ['loading', 'Slow loading'], ['offline', 'Offline'], ['saved', 'Saved toast']];
const Row = ({ k, v }) => <div className="flex justify-between border-t border-ds-line py-3 text-base"><span className="text-ds-muted">{k}</span><span className="font-bold text-ds-ink">{v}</span></div>;

/** S-06 Project Details. Route /projects/:id. States: default, closed, missing, error, loading, offline, saved. */
export default function S06Details() {
  const nav = useNavigate();
  const { id = 'p1' } = useParams();
  const forced = useForcedState();
  const offlineReal = useOffline();
  const mode = forced || (offlineReal ? 'offline' : 'default');
  const base = byId(id) ?? byId('p1');
  const p = mode === 'closed' ? byId('p4') : mode === 'missing' ? byId('p2') : base;
  const [saved, setSavedState] = useState(() => getSaved().includes(p.id));
  const [toast, setToast] = useState(mode === 'saved');
  const have = mySkills();
  const missing = p.skills.filter((s) => !have.includes(s));

  useEffect(() => { if (mode === 'saved') { setSavedState(true); setToast(true); } }, [mode]);

  const toggleSave = () => {
    const next = !saved;
    setSavedState(next);
    const ids = getSaved().filter((x) => x !== p.id);
    setSaved(next ? [...ids, p.id] : ids);
    setToast(next);
    if (next) setTimeout(() => setToast(false), 3000);
  };
  const undo = () => { setSavedState(false); setSaved(getSaved().filter((x) => x !== p.id)); setToast(false); };

  return (
    <>
      <PhoneFrame>
        <header className="flex h-14 items-center justify-between border-b border-ds-line bg-surface px-4">
          <button type="button" aria-label="Back" onClick={() => nav('/explore')} className="flex h-11 w-11 items-center justify-center"><ArrowLeft size={24} /></button>
          <h1 className="text-xl font-semibold text-ds-ink">Project Details</h1>
          <button type="button" aria-label={saved ? 'Remove from saved' : 'Save project'} aria-pressed={saved} onClick={toggleSave} className="flex h-11 w-11 items-center justify-center"><Bookmark size={24} className={saved ? 'fill-ds-success text-ds-success' : ''} /></button>
        </header>
        {mode === 'loading' && <Banner type="slow">Slow connection – still loading...</Banner>}
        {mode === 'offline' && <Banner type="offline">You're offline. Showing a saved copy of this project.</Banner>}

        {mode === 'error' ? (
          <ErrorState title="Couldn't load this project" text="Check your connection and try again." onRetry={() => nav(`/projects/${id}`)} onBack={() => nav('/explore')} />
        ) : mode === 'loading' ? (
          <div aria-hidden="true" className="space-y-4 p-4"><Bar w="w-3/4" h="h-6" /><Bar w="w-1/2" h="h-4" /><Bar w="w-20" h="h-7" /><div className="space-y-3 rounded-r16 border border-ds-line bg-surface p-4"><Bar w="w-1/3" /><Bar /><Bar /><Bar /></div><Bar h="h-3" /><Bar h="h-3" /><Bar w="w-2/3" h="h-3" /></div>
        ) : (
          <div className="h-[600px] overflow-y-auto px-4 pb-6 pt-5">
            <h2 className="text-2xl font-bold leading-tight text-ds-ink">{p.title}</h2>
            <p className="mt-1 text-base text-ds-muted">{p.prof} · {p.dept}</p>
            <span className={`mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-semibold ${p.open ? 'bg-[#E3F4EE] text-ds-success' : 'bg-ds-disabled text-ds-muted'}`}>{p.open ? <><CircleCheck size={18} /> Active</> : <><Lock size={18} /> Closed</>}</span>
            <section className="mt-4 rounded-r16 border border-ds-line bg-surface p-4">
              <p className="text-[15px] text-ds-muted">Required skills</p>
              <div className="mb-3 mt-2 flex flex-wrap gap-2">{p.skills.map((s) => <span key={s} className="rounded-full bg-[#E3F4EE] px-3 py-1 text-[15px] text-ds-secondary">{s}</span>)}</div>
              <Row k="Minimum GPA" v={p.gpa} /><Row k="Weekly hours" v={`${p.hours} hours`} /><Row k="Duration" v={`${p.sem} Semester${p.sem > 1 ? 's' : ''}`} />
            </section>
            {!p.open ? (
              <div className="mt-3 flex gap-3 rounded-r12 bg-ds-disabled p-4"><Info size={24} className="shrink-0 text-ds-muted" /><div><p className="font-bold text-ds-muted">Applications are closed</p><p className="text-[15px] text-ds-muted">This project is no longer taking students.</p></div></div>
            ) : missing.length ? (
              <div className="mt-3 flex gap-3 rounded-r12 border-2 border-[#C9930A] bg-[#FFF3D0] p-4"><TriangleAlert size={24} className="shrink-0 text-[#7A5200]" />
                <div><p className="font-bold text-[#7A5200]">Missing skill: {missing.join(', ')}</p><p className="text-[15px] text-ds-ink">You can still apply, but add {missing.join(', ')} to your profile to improve your match.</p>
                  <button type="button" onClick={() => nav('/onboarding')} className="mt-1 font-bold text-ds-secondary underline">Update profile skills</button></div></div>
            ) : (
              <div className="mt-3 flex gap-3 rounded-r12 border-2 border-ds-success bg-[#E3F4EE] p-4"><CircleCheck size={28} className="shrink-0 text-ds-success" /><div><p className="text-lg font-bold text-ds-success">Meets your profile skills</p><p className="text-[15px] text-ds-ink">You have {p.skills.join(' and ')}.</p></div></div>
            )}
            <h3 className="mt-5 text-lg font-bold text-ds-ink">About this project</h3>
            <p className="mt-1 text-base leading-relaxed text-ds-ink">{p.about}</p>
            {p.prereq?.length > 0 && (<><h3 className="mt-5 text-lg font-bold text-ds-ink">Prerequisites</h3><ul className="mt-1 list-disc space-y-1 pl-6 text-base text-ds-ink">{p.prereq.map((x) => <li key={x}>{x}</li>)}</ul></>)}
          </div>
        )}

        {mode !== 'error' && (
          <div className="absolute inset-x-0 bottom-16 border-t border-ds-line bg-surface p-4">
            <DarkButton disabled={!p.open || mode === 'loading' || mode === 'offline'} onClick={() => nav(`/projects/${p.id}/apply`)}
              className={!p.open || mode === 'loading' || mode === 'offline' ? '!bg-ds-disabled !text-ds-muted' : ''}>
              {!p.open ? 'Applications closed' : mode === 'offline' ? 'Connect to apply' : 'Apply Now'}
            </DarkButton>
          </div>
        )}
        {toast && (
          <div role="status" className="absolute inset-x-4 bottom-40 z-20 flex items-center justify-between rounded-r12 bg-ds-ink px-4 py-3 text-white">
            <span>Saved to your projects</span><button type="button" onClick={undo} className="font-bold text-[#B8CBFF]">Undo</button>
          </div>
        )}
        <NavBar active="explore" />
      </PhoneFrame>
      <DemoBar states={STATES} />
    </>
  );
}
