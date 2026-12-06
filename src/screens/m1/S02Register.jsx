import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ds/Button.jsx';
import DemoBar from '../../components/ds/DemoBar.jsx';
import Dialog from '../../components/ds/Dialog.jsx';
import Field from '../../components/ds/Field.jsx';
import PhoneFrame from '../../components/ds/PhoneFrame.jsx';
import Toast from '../../components/ds/Toast.jsx';
import TopBar from '../../components/ds/TopBar.jsx';
import { useForcedState, useOffline } from '../../lib/hooks.js';
import { addUser, findUser } from '../../lib/store.js';
import { MSG, isFullName, isPassword, isUniversityEmail } from '../../lib/validators.js';

const STATES = [
  ['default', 'Default'], ['validation', 'Validation error'], ['loading', 'Loading'],
  ['success', 'Success'], ['offline', 'Offline'], ['discard', 'Discard dialog'],
];
const empty = { name: '', email: '', role: 'Student', password: '', confirm: '' };

/** S-02 Register (sign-up form of S-02; the Log in form is on S-01). */
export default function S02Register() {
  const nav = useNavigate();
  const forced = useForcedState();
  const offlineReal = useOffline();
  const timer = useRef();
  const [f, setF] = useState(empty);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [dialog, setDialog] = useState(false);

  useEffect(() => {
    clearTimeout(timer.current);
    setF(empty); setSubmitted(false); setLoading(false); setSuccess(false); setDialog(false);
    const filled = { name: 'Ali Khan', email: 'name@university.edu.pk', role: 'Student', password: 'Password1', confirm: 'Password1' };
    if (forced === 'validation') { setF({ ...filled, email: 'name@univ', confirm: 'Password2' }); setSubmitted(true); }
    if (forced === 'loading') { setF(filled); setLoading(true); }
    if (forced === 'success') { setF(filled); setSuccess(true); }
    if (forced === 'offline') setF(empty);
    if (forced === 'discard') { setF(filled); setDialog(true); }
  }, [forced]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const offline = offlineReal || forced === 'offline';
  const set = (k) => (v) => setF((s) => ({ ...s, [k]: v }));
  const errors = {
    name: submitted && !isFullName(f.name) ? MSG.name : '',
    email: submitted && !isUniversityEmail(f.email) ? MSG.email : '',
    password: submitted && !isPassword(f.password) ? MSG.password : '',
    confirm: submitted && f.confirm !== f.password ? MSG.mismatch : '',
  };
  const dirty = f.name || f.email || f.password || f.confirm;

  const submit = (e) => {
    e?.preventDefault();
    setSubmitted(true);
    if (offline) return;
    if (!isFullName(f.name) || !isUniversityEmail(f.email) || !isPassword(f.password) || f.confirm !== f.password) return;
    if (findUser(f.email)) { return; }
    setLoading(true);
    timer.current = setTimeout(() => {
      addUser({ name: f.name.trim(), email: f.email.trim(), role: f.role, password: f.password });
      setLoading(false);
      setSuccess(true);
      timer.current = setTimeout(() => nav('/onboarding'), 1200);
    }, 1000);
  };

  return (
    <>
      <PhoneFrame>
        <TopBar title="Register" onBack={() => (dirty && !success ? setDialog(true) : nav('/login'))} />
        {offline && <Toast type="error">{MSG.offline}</Toast>}
        {success && <Toast type="success">Account created. Welcome!</Toast>}
        <form onSubmit={submit} noValidate className="flex min-h-[744px] flex-col px-6 pb-6 pt-6">
          <h2 className="text-2xl font-bold text-ds-ink">Create your account</h2>
          <p className="mt-2 text-base text-ds-muted">Join as a student or faculty member</p>
          <div className="mt-6 space-y-4">
            <Field id="name" label="Full Name" placeholder="Ali Khan" autoComplete="name" value={f.name} onChange={set('name')} error={errors.name} disabled={loading} />
            <Field id="email" label="University email" type="email" inputMode="email" autoComplete="email" placeholder="name@university.edu.pk"
              value={f.email} onChange={set('email')} error={errors.email} disabled={loading} />
            <div>
              <div id="role-label" className="mb-2 text-[13px] font-medium text-ds-ink">I am a</div>
              <div role="group" aria-labelledby="role-label" className="flex gap-3">
                {['Student', 'Faculty'].map((r) => (
                  <Button key={r} variant={f.role === r ? 'primary' : 'secondary'} aria-pressed={f.role === r} onClick={() => set('role')(r)} disabled={loading && false}>{r}</Button>
                ))}
              </div>
            </div>
            <Field id="password" label="Password" type="password" autoComplete="new-password" placeholder="Min. 8 characters" value={f.password} onChange={set('password')} error={errors.password} disabled={loading} />
            <Field id="confirm" label="Confirm Password" type="password" autoComplete="new-password" placeholder="Re-enter password" value={f.confirm} onChange={set('confirm')} error={errors.confirm} disabled={loading} />
          </div>
          <div className="mt-auto flex flex-col items-center gap-2 pt-8">
            <Button loading={loading} onClick={submit}>Create account</Button>
            <p className="text-[13px] text-ds-muted">
              Already have an account?{' '}
              <button type="button" onClick={() => nav('/login')} className="font-semibold text-ds-primary">Log in</button>
            </p>
          </div>
        </form>
        {dialog && (
          <Dialog title="Discard changes?" onCancel={() => setDialog(false)} onConfirm={() => nav('/login')}>
            Your draft will be lost if you leave now.
          </Dialog>
        )}
      </PhoneFrame>
      <DemoBar states={STATES} />
    </>
  );
}
