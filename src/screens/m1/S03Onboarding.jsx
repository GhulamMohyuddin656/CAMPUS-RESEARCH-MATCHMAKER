import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, FileText, Loader2, Upload } from 'lucide-react';
import Button from '../../components/ds/Button.jsx';
import DemoBar from '../../components/ds/DemoBar.jsx';
import PhoneFrame from '../../components/ds/PhoneFrame.jsx';
import TopBar from '../../components/ds/TopBar.jsx';
import { saveProfile, setOnboarded } from '../../lib/store.js';
import { useForcedState } from '../../lib/hooks.js';
import { MSG, formatSize, isPdf } from '../../lib/validators.js';

const SKILLS = ['Python', 'Machine Learning', 'Web Development', 'Data Analysis', 'Java'];
const STATES = [
  ['default', 'Default'], ['uploading', 'Uploading'], ['uploaded', 'File uploaded'],
  ['error', 'Upload error'], ['noskills', 'No skills'],
];

/** S-03 Onboarding Wizard ("Set up your profile"): transcript PDF + skills. */
export default function S03Onboarding() {
  const nav = useNavigate();
  const forced = useForcedState();
  const input = useRef();
  const timer = useRef();
  const [skills, setSkills] = useState(['Python', 'Machine Learning']);
  const [upload, setUpload] = useState({ status: 'idle', name: '', size: 0 });
  const [error, setError] = useState('');

  useEffect(() => {
    clearTimeout(timer.current);
    setSkills(['Python', 'Machine Learning']); setUpload({ status: 'idle', name: '', size: 0 }); setError('');
    if (forced === 'uploading') setUpload({ status: 'uploading', name: 'transcript.pdf', size: 0 });
    if (forced === 'uploaded') setUpload({ status: 'done', name: 'transcript.pdf', size: 1.2 * 1024 * 1024 });
    if (forced === 'error') setError(MSG.pdf);
    if (forced === 'noskills') setSkills([]);
  }, [forced]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const toggle = (s) => setSkills((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));

  const onFile = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!isPdf(file)) { setError(MSG.pdf); setUpload({ status: 'idle', name: '', size: 0 }); return; }
    setError('');
    setUpload({ status: 'uploading', name: file.name, size: file.size });
    timer.current = setTimeout(() => setUpload({ status: 'done', name: file.name, size: file.size }), 1200);
  };

  const finish = (save) => {
    if (save) saveProfile({ skills, transcript: upload.status === 'done' ? upload.name : null });
    setOnboarded();
    nav('/');
  };

  const boxBorder = error ? 'border-danger' : 'border-ds-primary';
  return (
    <>
      <PhoneFrame>
        <TopBar title="Set up your profile" />
        <div className="flex min-h-[744px] flex-col px-6 pb-6 pt-6">
          <p className="text-base text-ds-muted">This helps us match you with projects</p>

          <h2 className="mt-6 text-base font-semibold text-ds-ink">Transcript summary</h2>
          <input ref={input} type="file" accept="application/pdf" onChange={onFile} className="hidden" aria-label="Choose transcript PDF" />
          {upload.status === 'done' ? (
            <div className="mt-2 flex h-[72px] items-center gap-3 rounded-r12 border border-ds-line bg-surface px-4">
              <FileText size={32} className="text-ds-primary" aria-hidden="true" />
              <div>
                <div className="text-base font-semibold text-ds-ink">{upload.name}</div>
                <div className="text-[13px] text-ds-muted">{formatSize(upload.size)} · Uploaded</div>
              </div>
            </div>
          ) : (
            <button type="button" onClick={() => input.current?.click()} disabled={upload.status === 'uploading'}
              className={`mt-2 flex h-32 w-full flex-col items-center justify-center gap-1 rounded-r12 border-[1.5px] border-dashed bg-surface ${boxBorder}`}>
              {upload.status === 'uploading' ? (
                <>
                  <Loader2 size={32} className="animate-spin text-ds-primary" aria-hidden="true" />
                  <span className="text-base text-ds-ink">Uploading {upload.name}</span>
                </>
              ) : (
                <>
                  <Upload size={32} className="text-ds-primary" aria-hidden="true" />
                  <span className="text-base font-semibold text-ds-ink">Upload PDF</span>
                  <span className="text-[13px] text-ds-muted">Tap to choose a file · PDF, up to 5 MB</span>
                </>
              )}
            </button>
          )}
          {error && (
            <p role="alert" className="mt-2 flex items-start gap-1 text-[13px] text-danger">
              <AlertTriangle size={14} className="mt-[2px] shrink-0" aria-hidden="true" /> <span>{error}</span>
            </p>
          )}

          <h2 className="mt-6 text-base font-semibold text-ds-ink">Your skills</h2>
          <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Your skills">
            {SKILLS.map((s) => {
              const on = skills.includes(s);
              return (
                <button key={s} type="button" aria-pressed={on} onClick={() => toggle(s)}
                  className={`h-11 rounded-full px-4 text-base ${on ? 'border border-ds-primary bg-ds-primary font-semibold text-white' : 'border border-ds-line bg-surface text-ds-ink'}`}>
                  {s}
                </button>
              );
            })}
          </div>
          {skills.length === 0 && (
            <p role="alert" className="mt-3 flex items-start gap-1 text-[13px] text-danger">
              <AlertTriangle size={14} className="mt-[2px] shrink-0" aria-hidden="true" /> <span>{MSG.skills}</span>
            </p>
          )}

          <div className="mt-auto flex flex-col gap-2 pt-8">
            <Button disabled={skills.length === 0 || upload.status === 'uploading'} onClick={() => finish(true)}>Continue</Button>
            <Button variant="text" onClick={() => finish(false)}>Skip for now</Button>
          </div>
        </div>
      </PhoneFrame>
      <DemoBar states={STATES} />
    </>
  );
}
