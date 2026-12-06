// S-11 My Applications – Track Application Status (Task T3, Persona: Usman).
// Built by Member 3 (Alyan Riaz, 24F-0783).
// States: default, expanded card, filtered, empty, filter-empty, loading (skeleton + slow banner),
// error, offline (cached copy), withdraw dialog, withdrawn toast with Undo.
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronDown, ChevronUp, CloudOff, FileSearch, Check } from 'lucide-react'
import {
  TopBar, BottomNav, Button, Card, StatusBadge, Toast, Dialog, SlowBanner, OfflineBanner, SkeletonCard, StateBlock,
} from '../components/ui'
import { fetchApplications, getProject, withdrawApplication, restoreApplication, demoState } from '../lib/api'
import { PermissionBanner } from '../components/appwide'

const STEPS = ['Submitted', 'Under Review', 'Shortlisted']
const FILTERS = [
  { id: 'all', label: 'All', test: (a) => a.status !== 'Withdrawn' },
  { id: 'progress', label: 'In progress', test: (a) => a.status === 'Submitted' || a.status === 'Under Review' },
  { id: 'short', label: 'Shortlisted', test: (a) => a.status === 'Shortlisted' },
]

export default function MyApplications() {
  const nav = useNavigate()
  const [state, setState] = useState({ phase: 'loading' }) // loading | ready | error
  const [slow, setSlow] = useState(false)
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState(null)
  const [confirm, setConfirm] = useState(null)
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState(null)
  const [perm, setPerm] = useState(demoState() === 'permission')

  const load = useCallback(async () => {
    setState({ phase: 'loading' }); setSlow(false)
    const t = setTimeout(() => setSlow(true), 1500) // feedback if loading takes longer than a moment
    try {
      const res = await fetchApplications()
      setState({ phase: 'ready', ...res })
    } catch {
      setState({ phase: 'error' })
    } finally { clearTimeout(t) }
  }, [])
  useEffect(() => { load() }, [load])

  const all = state.items || []
  const visible = useMemo(() => {
    const f = FILTERS.find((x) => x.id === filter)
    return all.filter(f.test)
  }, [all, filter])

  async function doWithdraw() {
    setBusy(true)
    try {
      await withdrawApplication(confirm.id)
      const title = getProject(confirm.projectId).title
      setConfirm(null)
      setToast({ id: confirm.id, message: `Application to “${title}” withdrawn.` })
      load()
    } catch {
      setConfirm(null)
      setToast({ error: true, message: "Couldn't withdraw. Check your connection and try again." })
    } finally { setBusy(false) }
  }
  function undo() { restoreApplication(toast.id); setToast(null); load() }

  return (
    <div className="phone">
      <TopBar title="My Applications" back="/" />
      {state.phase === 'loading' && slow && <SlowBanner />}
      {state.cached && <OfflineBanner cachedAt={state.cachedAt} />}

      <main className="flex-1 overflow-y-auto px-4 py-4 space-y-3" aria-busy={state.phase === 'loading'}>
        {state.phase === 'loading' && <>{[0, 1, 2, 3].map((i) => <SkeletonCard key={i} />)}</>}

        {state.phase === 'error' && (
          <StateBlock icon={CloudOff} title="Couldn't load your applications"
            text="Something went wrong on our side. Your applications are safe. Try again in a moment.">
            <Button onClick={load}>Try again</Button>
            <Button variant="secondary" onClick={() => nav('/')}>Go back to Home</Button>
          </StateBlock>
        )}

        {state.phase === 'ready' && all.filter((a) => a.status !== 'Withdrawn').length === 0 && (
          <StateBlock icon={FileSearch} title="You haven't applied yet"
            text="When you apply to a research project, its status will show here.">
            <Button onClick={() => nav('/explore')}>Explore Projects</Button>
          </StateBlock>
        )}

        {state.phase === 'ready' && all.some(FILTERS[0].test) && (
          <>
            {perm && <PermissionBanner onOpen={() => setPerm(false)} onDismiss={() => setPerm(false)} />}
            <div className="flex gap-2 overflow-x-auto -mx-4 px-4" role="tablist" aria-label="Filter by status">
              {FILTERS.map((f) => {
                const n = all.filter(f.test).length
                const on = filter === f.id
                return (
                  <button key={f.id} role="tab" aria-selected={on} onClick={() => setFilter(f.id)}
                    className={`focus-ring min-h-[40px] px-3 shrink-0 whitespace-nowrap rounded-pill border text-caption font-medium inline-flex items-center gap-1 ${on ? 'bg-primary text-white border-primary' : 'bg-surface text-ink-muted border-line'}`}>
                    {on && <Check size={14} aria-hidden />}{f.label} ({n})
                  </button>
                )
              })}
            </div>
            <p className="text-caption text-ink-muted">Sorted by latest update</p>

            {visible.length === 0 && (
              <Card className="text-center text-caption text-ink-muted">
                No applications in this group yet.{' '}
                <button className="text-primary underline min-h-[48px]" onClick={() => setFilter('all')}>Show all</button>
              </Card>
            )}

            {visible.map((a) => (
              <AppCard key={a.id} app={a} expanded={open === a.id}
                onToggle={() => setOpen(open === a.id ? null : a.id)}
                onWithdraw={() => setConfirm(a)} offline={state.cached}
                onView={() => nav(`/projects/${a.projectId}`)} />
            ))}

            <Button variant="secondary" className="w-full" onClick={() => nav('/explore')}>Explore More Projects</Button>
          </>
        )}
      </main>

      {confirm && (
        <Dialog title="Withdraw this application?" confirm="Withdraw application" cancel="Keep application" danger loading={busy}
          onConfirm={doWithdraw} onCancel={() => setConfirm(null)}>
          {getProject(confirm.projectId).supervisor} will no longer see your application to “{getProject(confirm.projectId).title}”.
          You can undo this for a few seconds.
        </Dialog>
      )}
      {toast && <Toast message={toast.message} tone={toast.error ? 'error' : 'success'} action={toast.error ? null : 'Undo'} onAction={undo} onClose={() => setToast(null)} />}
      <BottomNav active="My App" />
    </div>
  )
}

function AppCard({ app, expanded, onToggle, onWithdraw, onView, offline }) {
  const p = getProject(app.projectId)
  const reached = STEPS.indexOf(app.status)
  const applied = new Date(app.appliedOn).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
  return (
    <Card className="space-y-3">
      <div>
        <h2 className="text-body font-semibold">{p.title}</h2>
        <p className="text-caption text-ink-muted">{p.supervisor} · {p.department}</p>
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        <StatusBadge status={app.status} prefix="Status:" />
        <span className="text-caption text-ink-muted">Last updated: {app.updatedAgo}</span>
      </div>

      {expanded && (
        <div className="rounded-btn bg-slate-50 border border-line p-3" id={`hist-${app.id}`}>
          <p className="text-caption font-semibold mb-2">Status history</p>
          <ol className="flex items-start justify-between">
            {STEPS.map((s, i) => {
              const done = i <= reached
              const h = app.history.find((x) => x.step === s)
              return (
                <li key={s} className="flex-1 flex flex-col items-center text-center relative">
                  {i > 0 && <span className={`absolute top-3 right-1/2 w-full h-0.5 ${i <= reached ? 'bg-primary' : 'bg-line'}`} aria-hidden />}
                  <span className={`relative z-10 w-6 h-6 rounded-full grid place-items-center border-2 ${done ? 'bg-primary border-primary text-white' : 'bg-surface border-line'}`}>
                    {done && <Check size={14} aria-hidden />}
                  </span>
                  <span className={`text-[12px] leading-4 mt-1 ${done ? 'font-semibold' : 'text-ink-faint'}`}>{s}</span>
                  <span className="text-[12px] leading-4 text-ink-faint">{h ? h.date : 'Not yet'}</span>
                </li>
              )
            })}
          </ol>
          {app.status === 'Submitted' && !offline && (
            <Button variant="text" className="w-full mt-2 !text-error" onClick={onWithdraw}>Withdraw application</Button>
          )}
        </div>
      )}

      <p className="text-caption text-ink-muted">Applied on: {applied}</p>
      <div className="flex border-t border-line -mx-4 -mb-4">
        <button className="focus-ring flex-1 min-h-[48px] text-caption text-primary font-semibold inline-flex items-center justify-center gap-1 border-r border-line"
          aria-expanded={expanded} aria-controls={`hist-${app.id}`} onClick={onToggle}>
          {expanded ? <>Hide history <ChevronUp size={16} aria-hidden /></> : <>Show history <ChevronDown size={16} aria-hidden /></>}
        </button>
        <button className="focus-ring flex-1 min-h-[48px] text-caption text-primary font-semibold" onClick={onView}>View project</button>
      </div>
    </Card>
  )
}
