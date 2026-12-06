// S-09 Create Research Posting (Task T2, Persona: Dr. Arshad). Built by Member 4 (Aitzaz Ali, 24F-0711).
// States: default (empty), filled (ready), validation errors, publishing, offline (saved as draft),
// leave-without-saving dialog, session expired (app-wide). Edit mode: /faculty/create?edit=<id>.
import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { AlertCircle, ArrowLeft, Check, CheckCircle2, WifiOff, X } from 'lucide-react'
import { BottomNav, Button, Dialog } from '../components/ui'
import { SessionExpiredDialog } from '../components/appwide'
import { getPosting, publishPosting, saveDraft, validatePosting, skillOptions, countWords } from '../lib/api'

const EMPTY = { title: '', scope: '', skills: [], minGpa: '', hours: '', duration: '' }

export default function CreatePosting() {
  const nav = useNavigate()
  const [params] = useSearchParams()
  const editing = params.get('edit') ? getPosting(params.get('edit')) : null
  const [form, setForm] = useState(() => (editing ? { ...EMPTY, ...editing, minGpa: String(editing.minGpa ?? ''), hours: String(editing.hours ?? '') } : EMPTY))
  const [errors, setErrors] = useState({})
  const [tried, setTried] = useState(false)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState(null) // 'offline' | 'server'
  const [leave, setLeave] = useState(false)
  const [session, setSession] = useState(false)
  const [picker, setPicker] = useState(false)
  const dirty = JSON.stringify(form) !== JSON.stringify(EMPTY) && !editing

  const live = useMemo(() => validatePosting(form), [form])
  const ready = Object.keys(live).length === 0
  const shown = tried ? live : errors
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const blur = (k) => () => setErrors((x) => ({ ...x, [k]: live[k] }))

  async function publish() {
    setTried(true); setNotice(null)
    if (!ready) { document.getElementById(`f-${Object.keys(live)[0]}`)?.focus(); return }
    setBusy(true)
    try {
      const p = await publishPosting(form)
      nav('/faculty/published', { state: { title: p.title, updated: Boolean(editing && editing.status === 'Active') } })
    } catch (e) {
      if (e.kind === 'offline') { saveDraft(form); setNotice('offline') }
      else if (e.kind === 'session') { saveDraft(form); setSession(true) }
      else if (e.kind === 'invalid') setErrors(e.errors)
      else setNotice('server')
    } finally { setBusy(false) }
  }
  function draft() { saveDraft(form); nav('/faculty', { state: { toast: 'Draft saved. Finish it any time from your dashboard.' } }) }
  function back() { dirty ? setLeave(true) : nav('/faculty') }
  const toggleSkill = (s) => setForm({ ...form, skills: form.skills.includes(s) ? form.skills.filter((x) => x !== s) : [...form.skills, s] })

  return (
    <div className="phone">
      <header className="flex items-center h-14 px-2 bg-surface border-b border-line shrink-0">
        <button className="focus-ring w-12 h-12 grid place-items-center rounded-full" aria-label="Back" onClick={back}><ArrowLeft size={24} /></button>
        <h1 className="text-title flex-1 text-center pr-12">{editing ? 'Edit Research Posting' : 'Create Research Posting'}</h1>
      </header>
      <main className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {tried && !ready && (
          <div role="alert" className="flex gap-2 rounded-btn border border-error bg-error-soft p-3 text-caption font-semibold text-error">
            <AlertCircle size={18} aria-hidden /> {Object.keys(live).length} field{Object.keys(live).length === 1 ? ' needs' : 's need'} attention before publishing.
          </div>
        )}
        <Field id="title" label="Project title *" error={shown.title}>
          <input id="f-title" value={form.title} onChange={set('title')} onBlur={blur('title')} placeholder="e.g. Crop Disease Detection Using ML" className={inputCls(shown.title)} aria-invalid={!!shown.title} aria-describedby="e-title" />
        </Field>
        <Field id="scope" label="Project scope & prerequisites *" error={shown.scope} hint={<span className="flex justify-between w-full"><span>At least 30 words.</span><span>{countWords(form.scope)} / 300 words</span></span>}>
          <textarea id="f-scope" rows={4} value={form.scope} onChange={set('scope')} onBlur={blur('scope')} placeholder="What will the student do? Which courses or skills must they already have?" className={inputCls(shown.scope) + ' resize-none'} aria-invalid={!!shown.scope} aria-describedby="e-scope" />
        </Field>
        <div className="space-y-1.5">
          <p className="text-caption font-semibold" id="skills-label">Required skills *</p>
          <div className="flex flex-wrap gap-1.5" role="group" aria-labelledby="skills-label" id="f-skills" tabIndex={-1}>
            {form.skills.map((s) => (
              <button key={s} onClick={() => toggleSkill(s)} aria-label={`Remove ${s}`} className="focus-ring min-h-[40px] px-3 rounded-pill bg-primary text-white text-caption font-medium inline-flex items-center gap-1"><Check size={14} aria-hidden />{s}<X size={14} aria-hidden /></button>
            ))}
            <button onClick={() => setPicker(!picker)} aria-expanded={picker} className="focus-ring min-h-[40px] px-3 rounded-pill border border-line bg-surface text-caption text-ink-muted">+ Add skill</button>
          </div>
          {picker && (
            <div className="flex flex-wrap gap-1.5 rounded-btn border border-line bg-surface p-2">
              {skillOptions.filter((s) => !form.skills.includes(s)).map((s) => (
                <button key={s} onClick={() => { toggleSkill(s); setErrors((x) => ({ ...x, skills: undefined })) }} className="focus-ring min-h-[40px] px-3 rounded-pill border border-line text-caption">{s}</button>
              ))}
            </div>
          )}
          {shown.skills ? <ErrorText id="skills">{shown.skills}</ErrorText> : <p className="text-caption text-ink-muted">Students who have these skills are shown first to you.</p>}
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Field id="minGpa" label="Minimum CGPA *" error={shown.minGpa} hint="0.0–4.0">
            <input id="f-minGpa" inputMode="decimal" value={form.minGpa} onChange={set('minGpa')} onBlur={blur('minGpa')} placeholder="e.g. 3.0" className={inputCls(shown.minGpa)} aria-invalid={!!shown.minGpa} aria-describedby="e-minGpa" />
          </Field>
          <Field id="hours" label="Weekly hours *" error={shown.hours} hint="1–20 hours">
            <input id="f-hours" inputMode="numeric" value={form.hours} onChange={set('hours')} onBlur={blur('hours')} placeholder="e.g. 8" className={inputCls(shown.hours)} aria-invalid={!!shown.hours} aria-describedby="e-hours" />
          </Field>
          <Field id="duration" label="Duration *" error={shown.duration}>
            <select id="f-duration" value={form.duration} onChange={set('duration')} onBlur={blur('duration')} className={inputCls(shown.duration)} aria-invalid={!!shown.duration}>
              <option value="">Choose</option><option>6 weeks</option><option>1 semester</option><option>2 semesters</option>
            </select>
          </Field>
          <Field id="dept" label="Department" hint="From your profile">
            <input value="Computer Science" disabled className={inputCls() + ' !bg-disabled-bg !text-disabled-text'} />
          </Field>
        </div>
        {notice === 'offline' && <Notice icon={WifiOff} tone="warning">No internet. Your posting was saved as a draft on this phone. Publish again when you are back online.</Notice>}
        {notice === 'server' && <Notice icon={AlertCircle} tone="error">We couldn't publish your posting. Nothing was lost. Please try again in a minute.</Notice>}
        {!notice && (ready
          ? <Notice icon={CheckCircle2} tone="success">All required fields completed — ready to publish.</Notice>
          : !tried && <Notice icon={AlertCircle} tone="neutral">Fields marked * are required. Use Save as Draft to finish later.</Notice>)}
        <div className="space-y-2 pb-2">
          <Button className="w-full" onClick={publish} loading={busy}>{busy ? 'Publishing…' : editing && editing.status === 'Active' ? 'Save changes' : 'Publish'}</Button>
          <Button variant="secondary" className="w-full" onClick={draft} disabled={busy}>Save as Draft</Button>
        </div>
      </main>
      {leave && (
        <div className="absolute inset-0 z-40 bg-black/50 grid place-items-center p-6" role="dialog" aria-modal="true" aria-labelledby="lv">
          <div className="w-full bg-surface rounded-card p-5 space-y-4">
            <h2 id="lv" className="text-h2">Leave without saving?</h2>
            <p className="text-body text-ink-muted">You have filled in this posting but not saved it. Save it as a draft so you can finish later from the dashboard.</p>
            <div className="flex flex-col gap-2">
              <Button onClick={draft}>Save as Draft and leave</Button>
              <Button variant="secondary" onClick={() => setLeave(false)}>Keep editing</Button>
              <Button variant="text" className="!text-error" onClick={() => nav('/faculty')}>Discard changes</Button>
            </div>
          </div>
        </div>
      )}
      {session && <SessionExpiredDialog onSignIn={() => nav('/faculty')} />}
      <BottomNav role="faculty" active="Create" />
    </div>
  )
}

const inputCls = (err) => `focus-ring w-full min-h-[48px] rounded-btn border px-3 text-body bg-surface ${err ? 'border-2 border-error' : 'border-line focus:border-2 focus:border-primary'}`
function ErrorText({ id, children }) {
  return <p id={`e-${id}`} role="alert" className="flex gap-1 text-caption text-error"><AlertCircle size={16} className="shrink-0 mt-0.5" aria-hidden />{children}</p>
}
function Field({ id, label, error, hint, children }) {
  return (
    <div className="space-y-1">
      <label htmlFor={`f-${id}`} className="block text-caption font-semibold">{label}</label>
      {children}
      {error ? <ErrorText id={id}>{error}</ErrorText> : hint ? <p className="text-caption text-ink-muted flex">{hint}</p> : null}
    </div>
  )
}
function Notice({ icon: Icon, tone, children }) {
  const cls = { success: 'bg-success-soft text-success', warning: 'bg-warning-soft text-warning border border-warning', error: 'bg-error-soft text-error border border-error', neutral: 'bg-neutral-soft text-ink-muted' }[tone]
  return <div role="status" className={`flex gap-2 rounded-btn p-3 text-caption ${cls}`}><Icon size={18} className="shrink-0" aria-hidden />{children}</div>
}
