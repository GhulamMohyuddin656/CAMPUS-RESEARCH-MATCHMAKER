// S-08 Faculty Dashboard (Task T2 start, Persona: Dr. Arshad). Built by Member 4 (Aitzaz Ali, 24F-0711).
// States: default, empty, loading (skeleton + slow banner), error, close dialog, closed + Undo toast,
// offline (saved copy), first-use coach mark (app-wide onboarding).
import { useCallback, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { CheckCircle2, CloudOff, PlusSquare } from 'lucide-react'
import {
  TopBar, BottomNav, Button, Card, Chip, StatusBadge, Toast, Dialog, SlowBanner, SkeletonCard, StateBlock,
} from '../components/ui'
import { OfflineNotice, CoachMark } from '../components/appwide'
import { fetchPostings, setPostingStatus } from '../lib/api'

export default function FacultyDashboard() {
  const nav = useNavigate()
  const [state, setState] = useState({ phase: 'loading' })
  const [slow, setSlow] = useState(false)
  const [confirm, setConfirm] = useState(null)
  const [busy, setBusy] = useState(false)
  const loc = useLocation()
  const [toast, setToast] = useState(loc.state?.toast ? { message: loc.state.toast } : null)
  const [tour, setTour] = useState(() => { try { return !localStorage.getItem('crm.tourDone') } catch { return false } })

  const load = useCallback(async () => {
    setState({ phase: 'loading' }); setSlow(false)
    const t = setTimeout(() => setSlow(true), 1500)
    try { setState({ phase: 'ready', ...(await fetchPostings()) }) } catch { setState({ phase: 'error' }) } finally { clearTimeout(t) }
  }, [])
  useEffect(() => { load() }, [load])

  const items = state.items || []
  const active = items.filter((p) => p.status === 'Active')
  const waiting = active.reduce((n, p) => n + (p.applicants || 0), 0)

  async function doClose() {
    setBusy(true)
    try {
      await setPostingStatus(confirm.id, 'Closed')
      setToast({ id: confirm.id, message: `“${confirm.title}” closed to new applications.` })
      setConfirm(null); load()
    } catch {
      setConfirm(null); setToast({ error: true, message: "Couldn't close the posting. Check your connection and try again." })
    } finally { setBusy(false) }
  }
  async function undo() { const id = toast.id; setToast(null); await setPostingStatus(id, 'Active'); load() }
  function endTour() { setTour(false); try { localStorage.setItem('crm.tourDone', '1') } catch { /* ignore */ } }

  return (
    <div className="phone">
      <TopBar title="Faculty Dashboard" />
      {state.phase === 'loading' && slow && <SlowBanner />}
      {state.cached && <OfflineNotice text={`You're offline. Showing postings saved at ${state.cachedAt}. Publishing will wait until you reconnect.`} />}
      <main className="flex-1 overflow-y-auto px-4 py-4 space-y-3" aria-busy={state.phase === 'loading'}>
        <h2 className="text-h1">Welcome, Dr. Arshad</h2>

        {state.phase === 'loading' && [0, 1, 2].map((i) => <SkeletonCard key={i} />)}
        {state.phase === 'error' && (
          <StateBlock icon={CloudOff} title="Couldn't load your postings" text="Your postings and applicants are safe. Check your connection and try again.">
            <Button onClick={load}>Try again</Button>
          </StateBlock>
        )}
        {state.phase === 'ready' && items.length === 0 && (
          <StateBlock icon={PlusSquare} title="No research postings yet" text="Create your first posting. Students will see it in Explore Projects as soon as you publish it.">
            <Button onClick={() => nav('/faculty/create')}>Create New Research Posting</Button>
          </StateBlock>
        )}
        {state.phase === 'ready' && items.length > 0 && (
          <>
            <div className="rounded-card bg-primary-soft p-4 space-y-2">
              <p className="text-body font-semibold">Recruit students for your lab</p>
              <p className="text-caption text-ink-muted">{active.length} active posting{active.length === 1 ? '' : 's'} · {waiting} applicants waiting</p>
              <Button className="w-full" onClick={() => nav('/faculty/create')}>Create New Research Posting</Button>
            </div>
            <div className="flex justify-between items-baseline">
              <h3 className="text-body font-semibold">Your research postings ({items.length})</h3>
              <span className="text-caption text-ink-muted">Newest first</span>
            </div>
            {items.map((p) => <PostingCard key={p.id} p={p} onClose={() => setConfirm(p)} />)}
          </>
        )}
      </main>
      {confirm && (
        <Dialog title="Close this posting?" confirm="Close posting" cancel="Keep it open" danger loading={busy} onConfirm={doClose} onCancel={() => setConfirm(null)}>
          Students can no longer apply to “{confirm.title}”. Its {confirm.applicants} applicant{confirm.applicants === 1 ? '' : 's'} will see the status “Closed”. You can reopen it later from this dashboard.
        </Dialog>
      )}
      {tour && state.phase === 'ready' && <CoachMark onSkip={endTour} onNext={endTour} />}
      {toast && <Toast message={toast.message} tone={toast.error ? 'error' : 'success'} action={toast.id ? 'Undo' : null} onAction={undo} onClose={() => setToast(null)} />}
      <BottomNav role="faculty" active="Dashboard" />
    </div>
  )
}

function PostingCard({ p, onClose }) {
  const nav = useNavigate()
  const draft = p.status === 'Draft'
  return (
    <Card className={`space-y-2 ${draft ? '!bg-neutral-soft' : ''}`}>
      <div className="flex items-start justify-between gap-2">
        <h4 className="text-body font-semibold">{p.title}</h4>
        {p.status === 'Active' && <StatusBadge status="Active" />}
        {p.status === 'Closed' && <StatusBadge status="Not Selected" label="Closed" />}
        {draft && <Chip>Draft</Chip>}
      </div>
      <p className="text-caption text-ink-muted">
        {draft ? `Draft · ${p.updated.toLowerCase()} · not visible to students` : `${p.department} · ${p.hours} hrs/week · ${p.duration}`}
      </p>
      {!draft && p.skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5">{p.skills.map((s) => <Chip key={s} tone="match"><CheckCircle2 size={14} aria-hidden />{s}</Chip>)}</div>
      )}
      {!draft && <p className="text-caption font-semibold">{p.applicants} applicant{p.applicants === 1 ? '' : 's'} · {p.status === 'Closed' ? p.updated : `${p.meetAll} meet all skills`}</p>}
      <div className="flex flex-col gap-1">
        {draft ? (
          <Button variant="secondary" className="w-full" onClick={() => nav(`/faculty/create?edit=${p.id}`)}>Resume &amp; Edit Draft</Button>
        ) : (
          <>
            <Button variant="secondary" className="w-full" onClick={() => nav('/faculty/applicants')}>View Applicants ({p.applicants})</Button>
            {p.status === 'Active' ? (
              <div className="grid grid-cols-2">
                <Button variant="text" onClick={() => nav(`/faculty/create?edit=${p.id}`)}>Edit posting</Button>
                <Button variant="text" onClick={onClose}>Close posting</Button>
              </div>
            ) : (
              <Button variant="text" onClick={() => setPostingStatus(p.id, 'Active').then(() => window.location.reload())}>Reopen posting</Button>
            )}
          </>
        )}
      </div>
    </Card>
  )
}
