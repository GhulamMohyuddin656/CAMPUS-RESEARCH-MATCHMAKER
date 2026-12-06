import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { BadgeCheck, Clock, Loader2 } from 'lucide-react';
import Button from '../../components/ds/Button.jsx';
import DemoBar from '../../components/ds/DemoBar.jsx';
import NavBar from '../../components/ds/NavBar.jsx';
import PhoneFrame from '../../components/ds/PhoneFrame.jsx';
import StatusBadge from '../../components/ds/StatusBadge.jsx';
import Toast from '../../components/ds/Toast.jsx';
import { useForcedState, useOffline } from '../../lib/hooks.js';
import { MSG } from '../../lib/validators.js';

const STATES = [['default', 'Default (submitted)'], ['loading', 'Loading: sending'], ['offline', 'Offline: saved for later']];

/** S-10 Application Submitted. S-07 can pass { project, professor } in the router state. */
export default function S10Submitted() {
  const nav = useNavigate();
  const { state } = useLocation();
  const forced = useForcedState();
  const offlineReal = useOffline();
  const timer = useRef();
  const project = state?.title ?? state?.project ?? 'Machine Learning Lab';
  const professor = state?.supervisor ?? state?.professor ?? 'Dr. Arshad';
  const [phase, setPhase] = useState('sending'); // sending | submitted | saved

  useEffect(() => {
    clearTimeout(timer.current);
    if (forced === 'loading') return setPhase('sending');
    if (forced === 'offline') return setPhase('saved');
    if (forced === 'default') return setPhase('submitted');
    setPhase('sending');
    timer.current = setTimeout(() => setPhase(offlineReal ? 'saved' : 'submitted'), 1200);
    return () => clearTimeout(timer.current);
  }, [forced, offlineReal]);

  const done = phase === 'submitted';
  const title = { sending: 'Sending your application…', submitted: 'Application Submitted', saved: 'Saved for later' }[phase];

  return (
    <>
      <PhoneFrame>
        {phase === 'saved' && <Toast type="error">{MSG.savedOffline}</Toast>}
        <div className="flex min-h-[800px] flex-col items-center px-6 pb-24 pt-24 text-center">
          {phase === 'sending' && <Loader2 size={56} className="animate-spin text-ds-primary" aria-hidden="true" />}
          {phase === 'submitted' && <BadgeCheck size={96} strokeWidth={1.5} className="text-ds-success" aria-hidden="true" />}
          {phase === 'saved' && <Clock size={56} strokeWidth={1.5} className="text-ds-muted" aria-hidden="true" />}
          <h1 className="mt-6 text-2xl font-bold text-ds-ink" aria-live="polite">{title}</h1>
          {done && (
            <>
              <p className="mt-2 text-base text-ds-muted">Your application for “{project}” was sent to {professor}.</p>
              <div className="mt-4"><StatusBadge tone="primary">Submitted</StatusBadge></div>
              <p className="mt-4 text-[13px] text-ds-muted">You’ll be notified when {professor} responds</p>
            </>
          )}
          {phase === 'saved' && <div className="mt-4"><StatusBadge tone="primary">Pending</StatusBadge></div>}
          <div className="mt-auto flex w-full flex-col gap-3 pt-10">
            <Button disabled={!done} onClick={() => nav('/applications')}>View My Application</Button>
            <Button variant="secondary" disabled={!done} onClick={() => nav('/')}>Back to Home</Button>
          </div>
        </div>
        <NavBar active="myapp" />
      </PhoneFrame>
      <DemoBar states={STATES} />
    </>
  );
}
