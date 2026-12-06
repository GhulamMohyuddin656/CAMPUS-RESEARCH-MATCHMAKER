// S-07 Apply to Project (Task T1, Persona: Usman). Built by Member 3 (Alyan Riaz, 24F-0783).
// States: default, focused, filled, too short, too long, submitting, duplicate, offline, server error.
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AlertCircle, CheckCircle2, FileText, WifiOff } from 'lucide-react'
import { TopBar, BottomNav, Button, Card, Chip, StatusBadge } from '../components/ui'
import { getProject, getStudent, submitApplication, countWords, matchSkills } from '../lib/api'

const MIN_WORDS = 20
const MAX_WORDS = 150

export default function ApplyToProject() {
  const { id = 'p1' } = useParams()
  const nav = useNavigate()
  const project = getProject(id)
  const student = getStudent()
  const draftKey = `crm.draft.${id}`
  const [text, setText] = useState(() => { try { return localStorage.getItem(draftKey) || '' } catch { return '' } })
  const [touched, setTouched] = useState(false)
  const [sending, setSending] = useState(false)
  const [serverError, setServerError] = useState(null) // 'duplicate' | 'offline' | 'server'

  // Keep the statement as a draft so nothing is lost if the student leaves for class.
  useEffect(() => { try { localStorage.setItem(draftKey, text) } catch { /* ignore */ } }, [text, draftKey])

  const words = countWords(text)
  const tooLong = words > MAX_WORDS
  const tooShort = words < MIN_WORDS
  const fieldError = tooLong
    ? `Your statement is ${words} words. Shorten it to ${MAX_WORDS} words or fewer.`
    : touched && tooShort
      ? `Write at least ${MIN_WORDS} words about why you fit this project (${words} so far).`
      : null
  const match = matchSkills(student.skills, project.skills)
  const meetsGpa = student.cgpa >= project.minGpa

  async function onSubmit() {
    setTouched(true)
    setServerError(null)
    if (tooShort || tooLong) {
      document.getElementById('statement')?.focus()
      return
    }
    setSending(true)
    try {
      await submitApplication(project.id, text.trim())
      try { localStorage.removeItem(draftKey) } catch { /* ignore */ }
      nav('/submitted', { state: { title: project.title, supervisor: project.supervisor } })
    } catch (e) {
      setServerError(e.kind || 'server')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="phone">
      <TopBar title="Apply to Project" back={`/projects/${project.id}`} />
      <main className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* Project summary stays visible: no need to remember what you are applying to */}
        <section>
          <h2 className="text-h2">{project.title}</h2>
          <p className="text-caption text-ink-muted">{project.supervisor} · {project.department}</p>
          <div className="mt-2"><StatusBadge status={project.status} /></div>
        </section>

        <section aria-labelledby="pre">
          <h3 id="pre" className="text-body font-semibold mb-2">Your pre-filled profile details</h3>
          <Card className="space-y-2 !bg-neutral-soft">
            <Row label="Student" value={`${student.name} (${student.roll})`} />
            <Row label="Department" value={student.department} />
            <Row label="CGPA" value={
              <span className={meetsGpa ? 'text-success' : 'text-warning'}>
                {student.cgpa.toFixed(2)} {meetsGpa ? `(meets ${project.minGpa.toFixed(1)} min)` : `(below ${project.minGpa.toFixed(1)} min)`}
              </span>} />
            <div>
              <p className="text-caption text-ink-muted mb-1">Matched skills</p>
              <div className="flex flex-wrap gap-1.5">
                {match.matched.map((s) => <Chip key={s} tone="match"><CheckCircle2 size={14} aria-hidden />{s}</Chip>)}
                {match.missing.map((s) => <Chip key={s}>Missing: {s}</Chip>)}
              </div>
            </div>
            <p className="text-caption text-ink-faint">Taken from your university profile. Edit them in Profile.</p>
          </Card>
        </section>

        <section>
          <label htmlFor="statement" className="text-body font-semibold">Statement of interest</label>
          <p id="st-hint" className="text-caption text-ink-muted mb-2">Why are you a good fit for this project? {MIN_WORDS}–{MAX_WORDS} words.</p>
          <textarea
            id="statement"
            rows={6}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={() => setTouched(true)}
            placeholder="e.g. I built a leaf classifier in Python and can give 8 hours a week…"
            aria-describedby="st-hint st-count st-err"
            aria-invalid={!!fieldError}
            className={`focus-ring w-full rounded-btn border-2 p-3 text-body resize-none bg-surface ${fieldError ? 'border-error' : 'border-line focus:border-primary'}`}
          />
          <div className="flex justify-between items-start mt-1 gap-2">
            <p id="st-err" className="text-caption text-error flex gap-1" role={fieldError ? 'alert' : undefined}>
              {fieldError && <><AlertCircle size={16} className="shrink-0 mt-0.5" aria-hidden />{fieldError}</>}
            </p>
            <p id="st-count" className={`text-caption shrink-0 ${tooLong ? 'text-error font-semibold' : 'text-ink-muted'}`} aria-live="polite">
              {words} / {MAX_WORDS} words
            </p>
          </div>
          {text && !sending && <p className="text-caption text-ink-faint">Draft saved on this phone.</p>}
        </section>

        <div className="flex items-center gap-2 rounded-btn border border-line bg-surface px-3 py-3 text-caption text-ink-muted">
          <FileText size={18} aria-hidden /> Your transcript summary is attached automatically.
        </div>

        {serverError && <ServerMessage kind={serverError} onView={() => nav('/applications')} />}

        <div className="space-y-2 pb-2">
          <Button className="w-full" onClick={onSubmit} loading={sending} disabled={tooLong}>
            {sending ? 'Sending…' : 'Confirm Submission'}
          </Button>
          <Button variant="text" className="w-full" onClick={() => nav(`/projects/${project.id}`)} disabled={sending}>
            Cancel and return to Project Details
          </Button>
        </div>
      </main>
      <BottomNav active="Explore" />
    </div>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between gap-3 text-caption">
      <span className="text-ink-muted">{label}</span>
      <span className="font-semibold text-right">{value}</span>
    </div>
  )
}

function ServerMessage({ kind, onView }) {
  const msg = {
    duplicate: { icon: AlertCircle, title: 'You have already applied to this project.', text: 'You can check its status in My Applications.' },
    offline: { icon: WifiOff, title: 'No internet connection.', text: 'Your statement is kept on this screen. Check your Wi-Fi or mobile data, then tap Confirm Submission again.' },
    server: { icon: AlertCircle, title: "We couldn't send your application.", text: 'Your statement is kept on this screen. Please try again in a minute.' },
  }[kind]
  const Icon = msg.icon
  return (
    <div role="alert" className="rounded-btn border-2 border-error bg-error-soft p-3 text-caption text-error">
      <p className="font-semibold flex gap-2"><Icon size={18} aria-hidden />{msg.title}</p>
      <p className="text-ink mt-1">{msg.text}</p>
      {kind === 'duplicate' && <Button variant="secondary" className="w-full mt-2" onClick={onView}>View My Applications</Button>}
    </div>
  )
}
