import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ds/Button.jsx';
import DemoBar from '../../components/ds/DemoBar.jsx';
import Field from '../../components/ds/Field.jsx';
import Logo from '../../components/ds/Logo.jsx';
import PhoneFrame from '../../components/ds/PhoneFrame.jsx';
import Toast from '../../components/ds/Toast.jsx';
import { useForcedState, useOffline } from '../../lib/hooks.js';
import { findUser, isOnboarded } from '../../lib/store.js';
import { MSG, isUniversityEmail } from '../../lib/validators.js';

const STATES = [
  ['default', 'Default'], ['focused', 'Focused'], ['validation', 'Validation error'], ['loading', 'Loading'],
  ['wrong-password', 'Wrong password'], ['disabled', 'Disabled'], ['offline', 'Offline'],
];

/** S-01 Splash: logo + Log in form + "Register now" (opens S-02). */
export default function S01Splash() {
  const nav = useNavigate();
  const forced = useForcedState();
  const offlineReal = useOffline();
  const timer = useRef();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pwError, setPwError] = useState('');
  const [left, setLeft] = useState(3);
  const [focusLook, setFocusLook] = useState(false);

  // Forced demo states (same frames as Figma, Figures 54-60).
  useEffect(() => {
    clearTimeout(timer.current);
    setEmail(''); setPassword(''); setTouched(false); setLoading(false); setPwError(''); setFocusLook(false);
    if (forced === 'focused') { setEmail('ali.khan@university.edu.pk'); setFocusLook(true); }
    if (forced === 'validation') { setEmail('f240111@univ'); setTouched(true); }
    if (forced === 'loading') { setEmail('ali.khan@university.edu.pk'); setPassword('Password1'); setLoading(true); }
    if (forced === 'wrong-password') { setEmail('ali.khan@university.edu.pk'); setPassword('wrongpass'); setPwError('Wrong password. 2 attempts left.'); }
  }, [forced]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const offline = offlineReal || forced === 'offline';
  const emailError = touched && !isUniversityEmail(email) ? MSG.email : '';
  const canSubmit = email.trim() !== '' && password !== '';

  const submit = (e) => {
    e?.preventDefault();
    if (offline) return;
    setTouched(true);
    if (!isUniversityEmail(email)) return;
    setPwError('');
    setLoading(true);
    timer.current = setTimeout(() => {
      const user = findUser(email);
      if (user && user.password === password) {
        nav(isOnboarded() ? '/' : '/onboarding');
        return;
      }
      const remaining = Math.max(left - 1, 0);
      setLeft(remaining);
      setPwError(remaining > 0 ? `Wrong password. ${remaining} attempt${remaining === 1 ? '' : 's'} left.` : 'No attempts left. Try again later.');
      setLoading(false);
    }, 1000);
  };

  return (
    <>
      <PhoneFrame>
        {offline && <Toast type="error">{MSG.offline}</Toast>}
        <form onSubmit={submit} noValidate className="flex min-h-[800px] flex-col px-6 pb-8 pt-16">
          <Logo />
          <div className="mt-8">
            <h1 className="text-2xl font-bold text-ds-ink">Welcome back</h1>
            <p className="mt-2 text-base text-ds-muted">Log in to continue</p>
          </div>
          <div className="mt-8 space-y-4">
            <Field id="email" label="University email" type="email" autoComplete="username" inputMode="email"
              placeholder="name@university.edu.pk" value={email} onChange={(v) => { setEmail(v); setPwError(''); }}
              onBlur={() => setTouched(true)} error={emailError} disabled={loading} focusLook={focusLook} />
            <Field id="password" label="Password" type="password" autoComplete="current-password" placeholder="••••••••"
              value={password} onChange={(v) => { setPassword(v); setPwError(''); }} error={pwError} disabled={loading} />
            <Button loading={loading} disabled={!canSubmit} onClick={submit} className="mt-2">Log in</Button>
          </div>
          <div className="mt-auto flex flex-col items-center gap-3 pt-10">
            <span className="text-[13px] text-ds-muted">New here?</span>
            <Button variant="secondary" onClick={() => nav('/register')}>Register now</Button>
          </div>
        </form>
      </PhoneFrame>
      <DemoBar states={STATES} />
    </>
  );
}
