import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowRight, Check, Clock, FileX } from 'lucide-react';
import Banner from '../../components/ds/Banner.jsx';
import Button from '../../components/ds/Button.jsx';
import DemoBar from '../../components/ds/DemoBar.jsx';
import NavBar from '../../components/ds/NavBar.jsx';
import PhoneFrame from '../../components/ds/PhoneFrame.jsx';
import TopBar from '../../components/ds/TopBar.jsx';
import { Bar } from '../../components/ds/Skeleton.jsx';
import { useForcedState, useOffline } from '../../lib/hooks.js';
import { byId, lastApplication, PROJECTS } from '../../lib/projects.js';

const STATES = [['default', 'Default'], ['empty', 'Empty'], ['error', 'Error'], ['loading', 'Slow loading'], ['offline', 'Offline']];
const BLUE = 'bg-[#1B4D9C]';

function Steps() {
  const dot = 'flex h-6 w-6 items-center justify-center rounded-full border-2';
  return (
    <div className="mt-4 flex items-start justify-between text-[13px]" aria-label="Progress: Submitted, Under Review, Shortlisted">
      <div className="flex flex-col items-center gap-1"><span className={`${dot} border-[#1B4D9C] ${BLUE} text-white`}><Check size={14} /></span>Submitted</div>
      <div className="mt-3 h-0.5 flex-1 bg-[#1B4D9C]" />
      <div className="flex flex-col items-center gap-1 font-bold"><span className={`${dot} border-[#1B4D9C] bg-white`}><span className="h-2 w-2 rounded-full bg-[#1B4D9C]" /></span>Under Review</div>
      <div className="mt-3 h-0.5 flex-1 border-t-2 border-dotted border-ds-muted" />
      <div className="flex flex-col items-center gap-1 text-ds-muted"><span className={`${dot} border-ds-muted bg-white`} />Shortlisted</div>
    </div>
  );
}

/** S-04 Student Home. States: default, empty, error, loading (slow), offline. */
export default function S04Home() {
  const nav = useNavigate();
  const forced = useForcedState();
  const offlineReal = useOffline();
  const [tick, setTick] = useState(0);
  const [ready, setReady] = useState(false);
  const mode = forced || (offlineReal ? 'offline' : 'default');
  const app = lastApplication();
  const proj = app && byId(app.id);

  useEffect(() => { setReady(false); const t = setTimeout(() => setReady(true), forced ? 0 : 600); return () => clearTimeout(t); }, [forced, tick]);
  const loading = mode === 'loading' || !ready;
  const open = PROJECTS.filter((p) => p.open).length + 9; // matches Figma copy "12 open projects"

  return (
    <>
      <PhoneFrame>
        <TopBar title="Student Home" />
        {mode === 'loading' && <Banner type="slow">Slow connection – still loading...</Banner>}
        {mode === 'offline' && <Banner type="offline">You're offline. Showing your saved status from 9:12 AM.</Banner>}
        <div className="px-4 pb-24 pt-6">
          <h2 className="text-2xl font-bold text-ds-ink">Welcome, Usman</h2>
          <section className={`mt-4 rounded-r16 ${BLUE} p-4 text-white`}>
            <p className="text-xl font-bold leading-tight">Find your next research project</p>
            <p className="mt-2 text-[15px]">{open} open projects on campus</p>
            <button type="button" onClick={() => nav('/explore')} className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-r12 bg-white text-base font-semibold text-[#1B4D9C]">
              Explore Research <ArrowRight size={18} aria-hidden="true" />
            </button>
          </section>

          <h3 className="mb-3 mt-6 text-lg font-semibold text-ds-ink">Latest application</h3>
          {loading ? (
            <div aria-hidden="true" className="space-y-3 rounded-r16 border border-ds-line bg-surface p-4">
              <Bar w="w-3/4" h="h-4" /><Bar w="w-1/2" h="h-3" /><Bar w="w-2/5" h="h-8" /><Bar w="w-1/3" h="h-3" /><Bar h="h-12" round="rounded-r12" />
            </div>
          ) : mode === 'empty' ? (
            <div className="rounded-r8 bg-surface p-6 text-center">
              <FileX size={28} className="mx-auto text-ds-muted" aria-hidden="true" />
              <p className="mt-2 text-xl font-semibold text-ds-ink">Nothing here yet</p>
              <p className="mt-1 text-[13px] text-ds-muted">Applications you submit will show up here</p>
              <div className="mx-auto mt-3 w-44"><Button onClick={() => nav('/explore')}>Browse Projects</Button></div>
            </div>
          ) : mode === 'error' ? (
            <div role="alert" className="rounded-r16 border-2 border-danger bg-[#FDF0F0] p-4">
              <p className="flex items-center gap-2 text-lg font-bold text-danger"><AlertCircle size={22} aria-hidden="true" /> Couldn't refresh your status</p>
              <p className="mt-2 text-base text-ds-ink">Check your connection and try again. Your saved applications are safe.</p>
              <button type="button" onClick={() => setTick((t) => t + 1)} className={`mt-4 h-12 w-full rounded-r12 ${BLUE} font-semibold text-white`}>Try again</button>
            </div>
          ) : (
            <div className="rounded-r16 border border-ds-line bg-surface p-4">
              <p className="text-lg font-bold text-ds-ink">{proj.title}</p>
              <p className="text-[15px] text-ds-muted">{proj.prof} · {proj.dept}</p>
              <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#FFF3D0] px-3 py-1.5 text-[15px] font-semibold text-[#7A5200]"><Clock size={18} aria-hidden="true" /> Status: {app.status}</span>
              <p className="mt-3 text-[15px] text-ds-muted">Last updated: {app.updated}</p>
              <Steps />
              <button type="button" onClick={() => nav('/applications')} className="mt-4 h-12 w-full rounded-r12 border-2 border-[#1B4D9C] font-semibold text-[#1B4D9C]">View My Applications</button>
            </div>
          )}
        </div>
        <NavBar active="home" />
      </PhoneFrame>
      <DemoBar states={STATES} />
    </>
  );
}
