// S-13 View Applicants (Task T2 follow-on, Persona: Dr. Arshad). Built by Member 3 (Alyan Riaz, 24F-0783).
// States: default (sorted by match), filtered, statement expanded, shortlisting (button loading),
// shortlisted + toast with Undo, transcript sheet, empty, loading, error.
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, CheckCircle2, CloudOff, Users, X } from 'lucide-react'
import {
  TopBar, BottomNav, Button, Card, Chip, StatusBadge, Toast, SlowBanner, SkeletonCard, StateBlock,
} from '../components/ui'
import { fetchApplicants, getProject, setApplicantStatus, matchSkills } from '../lib/api'

export default function ViewApplicants() {
  const nav = useNavigate()
  const project = getProject('p1')
  const [phase, setPhase] = useState('loading')
  const [slow, setSlow] = useState(false)
  const [list, setList] = useState([])
  const [sort, setSort] = useState('match') // match | gpa
  const [onlyShort, setOnlyShort] = useState(false)
  const [busyId, setBusyId] = useState(null)
  const [toast, setToast] = useState(null)
  const [sheet, setSheet] = useState(null)

  const load = useCallback(async () => {
    setPhase('loading'); setSlow(false)
    const t = setTimeout(() => setSlow(true), 1500)
    try { setList(await fetchApplicants(project.id)); setPhase('ready') }
    catch { setPhase('error') }
    finally { clearTimeout(t) }
  }, [project.id])
  useEffect(() => { load() }, [load])

  const rows = useMemo(() => {
    const scored = list.map((a) => {
      const m = matchSkills(a.skills, project.skills)
      return { ...a, m, meetsAll: m.all && a.cgpa >= project.minGpa }
    })
    const shown = onlyShort ? scored.filter((a) => a.status === 'Shortlisted') : scored
    return shown.sort((x, y) => sort === 'gpa'
      ? y.cgpa - x.cgpa
      : (y.meetsAll - x.meetsAll) || (y.m.matched.length - x.m.matched.length) || (y.cgpa - x.cgpa))
  }, [list, sort, onlyShort, project])

  async function change(a, status) {
    setBusyId(a.id)
    try {
      setList(await setApplicantStatus(a.id, status))
      setToast(status === 'Shortlisted'
        ? { id: a.id, undo: 'Submitted', message: `${a.name} shortlisted. They will see the new status.` }
        : { id: a.id, undo: 'Shortlisted', message: `${a.name} moved back to Submitted.` })
    } catch {
      setToast({ error: true, message: "Couldn't update the status. Check your connection and try again." })
    } finally { setBusyId(null) }
  }
  async function undo() {
    const t = toast; setToast(null)
    setList(await setApplicantStatus(t.id, t.undo))
  }

  const shortCount = list.filter((a) => a.status === 'Shortlisted').length

  return (
    <div className="phone">
      <TopBar title="View Applicants" back="/faculty" />
      {phase === 'loading' && slow && <SlowBanner />}
      <main className="flex-1 overflow-y-auto px-4 py-4 space-y-3" aria-busy={phase === 'loading'}>
        {/* Requirements stay in the header so the professor compares without remembering them */}
        <section className="space-y-1">
          <div className="flex items-start justify-between gap-2">
            <h2 className="text-h2">{project.title}</h2>
            <StatusBadge status={project.status} />
          </div>
          <p className="text-caption text-ink-muted">
            Needs: {project.skills.join(', ')} · Min CGPA {project.minGpa.toFixed(1)}
            {phase === 'ready' && <> · {list.length} applicants · {shortCount} shortlisted</>}
          </p>
        </section>

        {phase === 'loading' && [0, 1, 2].map((i) => <SkeletonCard key={i} />)}

        {phase === 'error' && (
          <StateBlock icon={CloudOff} title="Couldn't load applicants" text="The list didn't load. Nothing has changed. Try again in a moment.">
            <Button onClick={load}>Try again</Button>
            <Button variant="secondary" onClick={() => nav('/faculty')}>Back to Dashboard</Button>
          </StateBlock>
        )}

        {phase === 'ready' && list.length === 0 && (
          <StateBlock icon={Users} title="No applicants yet"
            text="Students who apply to this posting will appear here, with the best skill match first.">
            <Button variant="secondary" onClick={() => nav('/faculty')}>Back to Dashboard</Button>
          </StateBlock>
        )}

        {phase === 'ready' && list.length > 0 && (
          <>
            <div className="flex gap-2 flex-wrap">
              <Toggle on={sort === 'match'} onClick={() => setSort('match')}>Best match first</Toggle>
              <Toggle on={sort === 'gpa'} onClick={() => setSort('gpa')}>Highest CGPA</Toggle>
              <Toggle on={onlyShort} onClick={() => setOnlyShort(!onlyShort)}>Shortlisted only ({shortCount})</Toggle>
            </div>
            {rows.length === 0 && (
              <Card className="text-center text-caption text-ink-muted">No one shortlisted yet.
                <button className="text-primary underline ml-1 min-h-[48px]" onClick={() => setOnlyShort(false)}>Show all</button>
              </Card>
            )}
            {rows.map((a) => (
              <ApplicantCard key={a.id} a={a} busy={busyId === a.id}
                onShortlist={() => change(a, 'Shortlisted')}
                onUndo={() => change(a, 'Submitted')}
                onTranscript={() => setSheet(a)} />
            ))}
          </>
        )}
      </main>

      {sheet && <TranscriptSheet a={sheet} onClose={() => setSheet(null)} />}
      {toast && <Toast message={toast.message} tone={toast.error ? 'error' : 'success'} action={toast.error ? null : 'Undo'} onAction={undo} onClose={() => setToast(null)} />}
      <BottomNav role="faculty" active="Applicants" />
    </div>
  )
}

function Toggle({ on, children, ...rest }) {
  return (
    <button aria-pressed={on} {...rest}
      className={`focus-ring min-h-[40px] px-3 rounded-pill border text-caption font-medium inline-flex items-center gap-1 ${on ? 'bg-primary text-white border-primary' : 'bg-surface text-ink-muted border-line'}`}>
      {on && <Check size={14} aria-hidden />}{children}
    </button>
  )
}

function ApplicantCard({ a, busy, onShortlist, onUndo, onTranscript }) {
  const [more, setMore] = useState(false)
  const short = a.status === 'Shortlisted'
  return (
    <Card className={`space-y-3 ${short ? '!border-success !border-2' : ''}`}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-body font-semibold">{a.name} ({a.roll})</h3>
          <p className="text-caption text-ink-muted">{a.program} · Semester {a.semester} · CGPA {a.cgpa.toFixed(2)}</p>
        </div>
        {short ? <StatusBadge status="Shortlisted" />
          : a.meetsAll ? <Chip tone="match"><CheckCircle2 size={14} aria-hidden />Meets all</Chip>
          : <Chip>Partial match</Chip>}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {a.m.matched.map((s) => <Chip key={s} tone="match"><CheckCircle2 size={14} aria-hidden />{s}</Chip>)}
        {a.m.missing.map((s) => <Chip key={s}>Missing: {s}</Chip>)}
      </div>
      <div>
        <p className="text-caption font-semibold">Statement of interest</p>
        <p className={`text-caption text-ink ${more ? '' : 'line-clamp-2'}`}>“{a.statement}”</p>
        <button className="focus-ring text-caption text-primary font-semibold min-h-[40px]" onClick={() => setMore(!more)} aria-expanded={more}>
          {more ? 'Show less' : 'Read full statement'}
        </button>
      </div>
      {short ? (
        <Button variant="secondary" className="w-full" onClick={onUndo} loading={busy}>Undo shortlist</Button>
      ) : (
        <div className="grid grid-cols-2 gap-2">
          <Button onClick={onShortlist} loading={busy}>Shortlist</Button>
          <Button variant="secondary" onClick={onTranscript} disabled={busy}>View Transcript</Button>
        </div>
      )}
    </Card>
  )
}

function TranscriptSheet({ a, onClose }) {
  return (
    <div className="absolute inset-0 z-40 bg-black/50 flex items-end" role="dialog" aria-modal="true" aria-labelledby="tr-title" onClick={onClose}>
      <div className="w-full bg-surface rounded-t-card p-5 space-y-3" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h2 id="tr-title" className="text-h2">Transcript summary</h2>
          <button className="focus-ring w-12 h-12 grid place-items-center" aria-label="Close" onClick={onClose}><X size={22} /></button>
        </div>
        <p className="text-caption text-ink-muted">{a.name} · {a.program} · Semester {a.semester}</p>
        <table className="w-full text-caption">
          <tbody>
            {[['CGPA', a.cgpa.toFixed(2)], ['Programming Fundamentals', 'A-'], ['Data Structures', 'B+'], ['Artificial Intelligence', 'A'], ['Probability & Statistics', 'B']].map(([k, v]) => (
              <tr key={k} className="border-b border-line"><td className="py-2 text-ink-muted">{k}</td><td className="py-2 text-right font-semibold">{v}</td></tr>
            ))}
          </tbody>
        </table>
        <Button className="w-full" onClick={onClose}>Done</Button>
      </div>
    </div>
  )
}
