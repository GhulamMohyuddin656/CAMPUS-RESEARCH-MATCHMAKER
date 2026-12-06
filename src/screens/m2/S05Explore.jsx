import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronDown, ChevronRight, CircleCheck, Clock, FileSearch, Lock, Search, X } from 'lucide-react';
import Banner from '../../components/ds/Banner.jsx';
import DemoBar from '../../components/ds/DemoBar.jsx';
import ErrorState, { DarkButton } from '../../components/ds/ErrorState.jsx';
import NavBar from '../../components/ds/NavBar.jsx';
import PhoneFrame from '../../components/ds/PhoneFrame.jsx';
import { SkeletonCard } from '../../components/ds/Skeleton.jsx';
import TopBar from '../../components/ds/TopBar.jsx';
import { useForcedState, useOffline } from '../../lib/hooks.js';
import { ALL_SKILLS, PROJECTS } from '../../lib/projects.js';

const STATES = [['default', 'Default'], ['empty', 'No results'], ['error', 'Error'], ['sheet', 'Skills filter'], ['loading', 'Slow loading'], ['offline', 'Offline'], ['filtered', 'Filtered'], ['closed', 'Show closed']];
const chip = 'flex h-11 shrink-0 whitespace-nowrap items-center gap-1 rounded-full border-[1.5px] border-ds-muted px-4 text-base text-ds-ink';

function Card({ p, onOpen }) {
  return (
    <button type="button" onClick={onOpen} className="w-full rounded-r16 border border-ds-line bg-surface p-4 text-left">
      <div className="flex items-start justify-between"><h3 className="text-lg font-bold text-ds-ink">{p.short}</h3><ChevronRight size={20} className="text-ds-muted" aria-hidden="true" /></div>
      <p className="text-[15px] text-ds-muted">{p.prof} · {p.dept}</p>
      <div className="mt-2 flex flex-wrap gap-2">{p.skills.map((s) => <span key={s} className="rounded-full bg-[#E3F4EE] px-3 py-1 text-[15px] text-ds-secondary">{s}</span>)}</div>
      <div className="mt-3 flex items-center justify-between text-[15px] text-ds-muted">
        <span className="flex items-center gap-2"><Clock size={18} aria-hidden="true" /> {p.hours} hrs/week · {p.sem} {p.sem > 1 ? 'semesters' : 'semester'}</span>
        {p.open
          ? <span className="flex items-center gap-1 rounded-full bg-[#E3F4EE] px-3 py-1.5 font-semibold text-ds-success"><CircleCheck size={18} aria-hidden="true" /> Active</span>
          : <span className="flex items-center gap-1 rounded-full bg-ds-disabled px-3 py-1.5 font-semibold text-ds-muted"><Lock size={16} aria-hidden="true" /> Closed</span>}
      </div>
    </button>
  );
}

/** S-05 Explore Projects. States: default, empty, error, sheet, loading, offline, filtered, closed. */
export default function S05Explore() {
  const nav = useNavigate();
  const forced = useForcedState();
  const offlineReal = useOffline();
  const [query, setQuery] = useState('');
  const [skills, setSkills] = useState(forced === 'filtered' || forced === 'sheet' ? ['Python', 'Machine Learning'] : []);
  const [matchAll, setMatchAll] = useState(true);
  const [showClosed, setShowClosed] = useState(forced === 'closed');
  const [sheet, setSheet] = useState(forced === 'sheet');
  const [failed, setFailed] = useState(false);
  const mode = forced || (offlineReal ? 'offline' : 'default');

  useEffect(() => { setSkills(['filtered', 'sheet'].includes(forced) ? ['Python', 'Machine Learning'] : []); setShowClosed(forced === 'closed'); setSheet(forced === 'sheet'); setQuery(''); }, [forced]);

  const list = useMemo(() => {
    if (mode === 'empty') return [];
    return PROJECTS.filter((p) => (showClosed || p.open)
      && (!query || (p.title + p.prof + p.skills.join(' ')).toLowerCase().includes(query.toLowerCase()))
      && (!skills.length || (matchAll ? skills.every((s) => p.skills.includes(s)) : skills.some((s) => p.skills.includes(s)))));
  }, [mode, showClosed, query, skills, matchAll]);

  const toggle = (s) => setSkills((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));
  const clear = () => { setSkills([]); setQuery(''); };
  const body = mode === 'error' || failed ? 'error' : mode === 'loading' ? 'loading' : list.length ? 'list' : 'empty';

  return (
    <>
      <PhoneFrame>
        <TopBar title="Explore Projects" onBack={() => nav('/')} />
        <div className="px-4 pt-4">
          <label className="flex h-12 items-center gap-2 rounded-r12 border-[1.5px] border-ds-muted bg-surface px-3">
            <Search size={20} className="text-ds-muted" aria-hidden="true" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects" aria-label="Search projects" className="w-full bg-transparent text-base outline-none placeholder:text-ds-muted" />
          </label>
          <div className="mt-3 flex gap-2 overflow-x-auto">
            <button type="button" onClick={() => setSheet(true)} className={chip}>Skills{skills.length ? ` (${skills.length})` : ''} <ChevronDown size={16} aria-hidden="true" /></button>
            <button type="button" className={chip}>Department <ChevronDown size={16} aria-hidden="true" /></button>
            <button type="button" className={chip}>Duration <ChevronDown size={16} aria-hidden="true" /></button>
          </div>
        </div>
        {mode === 'loading' && <Banner type="slow">Slow connection – still loading...</Banner>}
        {mode === 'offline' && <Banner type="offline">You're offline. Showing projects saved at 9:20 AM.</Banner>}
        <div className="px-4 pb-24">
          {(body === 'list' || body === 'empty' || body === 'loading') && (
            <div className="mb-3 mt-3 flex items-start justify-between">
              <div>
                <p className="text-lg font-bold text-ds-ink">{showClosed ? 'Projects' : `${body === 'empty' ? 0 : list.length} project${list.length === 1 ? '' : 's'}`}</p>
                {body === 'list' && <p className="text-[15px] text-ds-muted">{showClosed ? 'Open and closed projects' : skills.length ? 'Matches all selected skills' : 'Closed projects are hidden'}</p>}
              </div>
              <label className="flex items-center gap-2 whitespace-nowrap text-[13px] text-ds-muted">
                Show closed projects
                <input type="checkbox" role="switch" checked={showClosed} onChange={(e) => setShowClosed(e.target.checked)} className="h-6 w-11 cursor-pointer appearance-none rounded-full border-2 border-ds-muted bg-surface transition checked:border-ds-ink checked:bg-ds-ink" />
              </label>
            </div>
          )}
          {body === 'list' && <div className="space-y-3">{list.map((p) => <Card key={p.id} p={p} onOpen={() => nav(`/projects/${p.id}`)} />)}</div>}
          {body === 'loading' && <div className="space-y-3">{[1, 2, 3].map((i) => <SkeletonCard key={i} />)}</div>}
          {body === 'empty' && (
            <div className="flex flex-col items-center px-2 pt-6 text-center">
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#E8EEFB]"><FileSearch size={56} className="text-[#1B4D9C]" aria-hidden="true" /></div>
              <h2 className="mt-8 text-xl font-bold text-ds-ink">No projects match your filters</h2>
              <p className="mt-2 text-base text-ds-muted">Try removing a skill or department filter, or look at closed projects too.</p>
              <DarkButton className="mt-8" onClick={() => { clear(); if (forced) nav('/explore'); }}>Clear filters</DarkButton>
              <button type="button" onClick={() => setShowClosed(true)} className="mt-4 h-12 font-semibold text-[#1B4D9C]">Show closed projects</button>
            </div>
          )}
          {body === 'error' && <ErrorState title="Couldn't load projects" text="Check your connection and try again." onRetry={() => { setFailed(false); if (forced) nav('/explore'); }} onBack={() => nav('/')} />}
        </div>

        {sheet && (
          <div className="absolute inset-0 z-30 flex items-end bg-black/50" onClick={() => setSheet(false)}>
            <div role="dialog" aria-label="Filter by skills" onClick={(e) => e.stopPropagation()} className="w-full rounded-t-3xl bg-surface p-6 pb-8">
              <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-ds-line" />
              <div className="flex items-center justify-between"><h2 className="text-xl font-bold text-ds-ink">Filter by skills</h2><button type="button" aria-label="Close" onClick={() => setSheet(false)}><X size={24} /></button></div>
              <p className="mt-3 text-base text-ds-muted">Show projects that match</p>
              <div className="mt-2 grid grid-cols-2 rounded-r12 bg-ds-disabled p-1 text-base font-semibold">
                {[[false, 'Any skill'], [true, 'All skills']].map(([v, l]) => (
                  <button key={l} type="button" onClick={() => setMatchAll(v)} aria-pressed={matchAll === v} className={`h-11 rounded-r8 ${matchAll === v ? 'bg-[#1B4D9C] text-white' : 'text-ds-ink'}`}>{l}</button>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {ALL_SKILLS.map((s) => { const on = skills.includes(s); return (
                  <button key={s} type="button" aria-pressed={on} onClick={() => toggle(s)} className={`flex h-11 items-center gap-1 rounded-full border-[1.5px] px-4 text-base ${on ? 'border-[#1B4D9C] bg-[#E8EEFB] font-semibold text-[#1B4D9C]' : 'border-ds-muted text-ds-ink'}`}>{on && <Check size={18} />}{s}</button>
                ); })}
              </div>
              <p className="mt-4 text-[15px] text-ds-muted">Showing projects that match {matchAll ? 'all' : 'any'} selected skills</p>
              <DarkButton className="mt-4" onClick={() => setSheet(false)}>Show {list.length} project{list.length === 1 ? '' : 's'}</DarkButton>
              <button type="button" onClick={() => setSkills([])} className="mt-2 h-12 w-full font-semibold text-[#1B4D9C]">Clear skills</button>
            </div>
          </div>
        )}
        <NavBar active="explore" />
      </PhoneFrame>
      <DemoBar states={STATES} />
    </>
  );
}
