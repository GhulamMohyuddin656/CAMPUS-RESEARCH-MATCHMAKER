// App-wide states (Section 5.2). Built by Member 4 (Aitzaz Ali, 24F-0711).
// First use (coach mark), no internet, server error, session expired, permission denied.
import { useNavigate } from 'react-router-dom'
import { AlertCircle, Clock, CloudOff, WifiOff } from 'lucide-react'
import { Button, StateBlock } from './ui'

export function OfflineNotice({ text }) {
  return (
    <div className="flex items-start gap-2 bg-warning-soft text-warning text-caption px-4 py-2" role="status">
      <WifiOff size={16} className="mt-0.5 shrink-0" aria-hidden /> {text}
    </div>
  )
}

// First use: one tip at a time, skippable, shown once.
export function CoachMark({ onSkip, onNext }) {
  return (
    <div className="absolute inset-0 z-40 bg-black/55 flex items-end p-6 pb-24" role="dialog" aria-modal="true" aria-labelledby="tour-title">
      <div className="w-full bg-surface rounded-card p-4 space-y-2">
        <p className="text-[12px] font-semibold text-primary">1 of 3 · Welcome, Dr. Arshad</p>
        <h2 id="tour-title" className="text-h2">Start here</h2>
        <p className="text-caption text-ink-muted">Create your first research posting. It takes about 3 minutes, and you can save it as a draft at any time.</p>
        <div className="grid grid-cols-2 gap-2 pt-1">
          <Button variant="text" onClick={onSkip}>Skip tour</Button>
          <Button onClick={onNext}>Next tip</Button>
        </div>
      </div>
    </div>
  )
}

export function OfflinePage({ onRetry }) {
  const nav = useNavigate()
  return (
    <StateBlock icon={WifiOff} title="You're offline" text="Check your Wi-Fi or mobile data. Pages you opened before are still available, and anything you write is kept on this phone.">
      <Button onClick={onRetry}>Try again</Button>
      <Button variant="secondary" onClick={() => nav('/applications')}>Open saved projects</Button>
    </StateBlock>
  )
}

export function ServerErrorPage({ onRetry }) {
  const nav = useNavigate()
  return (
    <StateBlock icon={CloudOff} title="Something went wrong on our side" text="This is not your fault and your data is safe. Please try again in a few minutes. If it keeps happening, contact the CS office (reference: CRM-503).">
      <Button onClick={onRetry}>Try again</Button>
      <Button variant="secondary" onClick={() => nav('/')}>Go to Home</Button>
    </StateBlock>
  )
}

export function SessionExpiredDialog({ onSignIn }) {
  return (
    <div className="absolute inset-0 z-50 bg-black/50 grid place-items-center p-6" role="alertdialog" aria-modal="true" aria-labelledby="sess-title">
      <div className="w-full bg-surface rounded-card p-5 space-y-4">
        <Clock size={28} className="text-primary" aria-hidden />
        <h2 id="sess-title" className="text-h2">Your session has ended</h2>
        <p className="text-body text-ink-muted">For your security you were signed out after 30 minutes without activity. Your posting is saved as a draft. Sign in again to continue where you left off.</p>
        <Button className="w-full" onClick={onSignIn}>Sign in with university account</Button>
      </div>
    </div>
  )
}

export function PermissionBanner({ onOpen, onDismiss }) {
  return (
    <div className="flex gap-2 rounded-card border border-warning bg-warning-soft p-3" role="status">
      <AlertCircle size={20} className="text-warning shrink-0" aria-hidden />
      <div className="space-y-1 text-caption">
        <p className="font-semibold text-warning">Notifications are blocked</p>
        <p>You will still see every status change here, but you won't get alerts. To turn them on: Settings › Apps › Campus Research Matchmaker › Notifications.</p>
        <div className="flex gap-4">
          <button className="focus-ring min-h-[40px] font-bold text-primary" onClick={onOpen}>Open Settings</button>
          <button className="focus-ring min-h-[40px] text-ink-muted" onClick={onDismiss}>Not now</button>
        </div>
      </div>
    </div>
  )
}
