// Shared components used by S-07, S-11 and S-13.
// Each one matches a Figma component and its variants on the Design System page.
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft, Home, Search, FileText, User, LayoutDashboard, PlusSquare, Users,
  Loader2, CheckCircle2, AlertCircle, Clock, Send, XCircle, WifiOff, Star, Undo2,
} from 'lucide-react'

// Button: primary | secondary | text ; disabled ; loading
export function Button({ variant = 'primary', loading, disabled, children, className = '', ...rest }) {
  const base = 'focus-ring inline-flex items-center justify-center gap-2 rounded-btn text-button min-h-[48px] px-4 transition-colors'
  const styles = {
    primary: 'bg-primary text-white active:bg-primary-pressed',
    secondary: 'bg-surface text-primary border-2 border-primary active:bg-primary-soft',
    text: 'text-primary underline underline-offset-4 active:bg-primary-soft',
    danger: 'bg-error text-white active:opacity-90',
  }
  const off = disabled || loading
  return (
    <button
      className={`${base} ${off && !loading ? 'bg-disabled-bg text-disabled-text border-0' : styles[variant]} ${className}`}
      disabled={off}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && <Loader2 size={20} className="animate-spin" aria-hidden />}
      {children}
    </button>
  )
}

export function TopBar({ title, back }) {
  const nav = useNavigate()
  return (
    <header className="flex items-center h-14 px-2 bg-surface border-b border-line shrink-0">
      {back && (
        <button className="focus-ring w-12 h-12 grid place-items-center rounded-full" aria-label="Back" onClick={() => nav(back)}>
          <ArrowLeft size={24} />
        </button>
      )}
      <h1 className="text-title flex-1 text-center pr-12">{title}</h1>
    </header>
  )
}

const studentTabs = [
  { label: 'Home', icon: Home, to: '/' },
  { label: 'Explore', icon: Search, to: '/explore' },
  { label: 'My App', icon: FileText, to: '/applications' },
  { label: 'Profile', icon: User, to: '/profile' },
]
const facultyTabs = [
  { label: 'Dashboard', icon: LayoutDashboard, to: '/faculty' },
  { label: 'Create', icon: PlusSquare, to: '/faculty/create' },
  { label: 'Applicants', icon: Users, to: '/faculty/applicants' },
  { label: 'Profile', icon: User, to: '/profile' },
]
export function BottomNav({ role = 'student', active }) {
  const nav = useNavigate()
  const tabs = role === 'student' ? studentTabs : facultyTabs
  return (
    <nav className="grid grid-cols-4 h-16 bg-surface border-t border-line shrink-0" aria-label="Main">
      {tabs.map(({ label, icon: Icon, to }) => {
        const on = label === active
        return (
          <button key={label} onClick={() => nav(to)} aria-current={on ? 'page' : undefined}
            className={`focus-ring relative flex flex-col items-center justify-center gap-0.5 text-[16px] leading-5 ${on ? 'text-primary font-bold' : 'text-ink-muted'}`}>
            {on && <span className="absolute top-0 h-1 w-10 rounded-b bg-primary" />}
            <Icon size={22} aria-hidden />
            {label}
          </button>
        )
      })}
    </nav>
  )
}

// Status badge: icon + text + colour, so colour is never the only signal.
const STATUS = {
  Submitted: { icon: Send, cls: 'bg-slate-100 text-slate-700 border-slate-300' },
  'Under Review': { icon: Clock, cls: 'bg-warning-soft text-warning border-amber-300' },
  Shortlisted: { icon: Star, cls: 'bg-success-soft text-success border-green-300' },
  'Not Selected': { icon: XCircle, cls: 'bg-error-soft text-error border-red-300' },
  Withdrawn: { icon: Undo2, cls: 'bg-slate-100 text-slate-600 border-slate-300' },
  Active: { icon: CheckCircle2, cls: 'bg-success-soft text-success border-green-300' },
}
export function StatusBadge({ status, prefix, label }) {
  const s = STATUS[status] || STATUS.Submitted
  const Icon = s.icon
  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-pill border px-2.5 py-0.5 text-caption font-medium ${s.cls}`}>
      <Icon size={14} aria-hidden />{label || (prefix ? `${prefix} ${status}` : status)}
    </span>
  )
}

export function Chip({ children, tone = 'neutral' }) {
  const t = tone === 'match' ? 'bg-primary-soft text-primary-pressed border-blue-300' : 'bg-surface text-ink-muted border-line'
  return <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-pill border px-2.5 py-0.5 text-caption ${t}`}>{children}</span>
}

export function Card({ children, className = '', ...rest }) {
  return <div className={`bg-surface rounded-card border border-line shadow-card p-4 ${className}`} {...rest}>{children}</div>
}

// Toast / snackbar with optional action (used for Undo).
export function Toast({ message, action, onAction, onClose, tone = 'success' }) {
  useEffect(() => { const t = setTimeout(onClose, 5000); return () => clearTimeout(t) }, [onClose])
  const Icon = tone === 'success' ? CheckCircle2 : AlertCircle
  return (
    <div role="status" aria-live="polite" className="absolute left-4 right-4 bottom-20 z-30 flex items-center gap-3 rounded-btn bg-ink text-white px-4 py-3 shadow-lg">
      <Icon size={20} className={tone === 'success' ? 'text-green-300' : 'text-red-300'} aria-hidden />
      <span className="flex-1 text-caption">{message}</span>
      {action && <button className="focus-ring font-semibold text-blue-200 min-h-[48px] px-2" onClick={onAction}>{action}</button>}
    </div>
  )
}

export function Dialog({ title, children, confirm, cancel = 'Cancel', onConfirm, onCancel, danger, loading }) {
  return (
    <div className="absolute inset-0 z-40 bg-black/50 grid place-items-center p-6" role="dialog" aria-modal="true" aria-labelledby="dlg-title">
      <div className="w-full bg-surface rounded-card p-5 space-y-4">
        <h2 id="dlg-title" className="text-h2">{title}</h2>
        <div className="text-body text-ink-muted">{children}</div>
        <div className="flex flex-col gap-2">
          <Button variant={danger ? 'danger' : 'primary'} onClick={onConfirm} loading={loading}>{confirm}</Button>
          <Button variant="secondary" onClick={onCancel} disabled={loading}>{cancel}</Button>
        </div>
      </div>
    </div>
  )
}

export function SlowBanner() {
  return (
    <div className="flex items-center gap-2 bg-primary-soft text-primary-pressed text-caption px-4 py-2" role="status">
      <Loader2 size={16} className="animate-spin" aria-hidden /> Slow connection – still loading…
    </div>
  )
}

export function OfflineBanner({ cachedAt }) {
  return (
    <div className="flex items-center gap-2 bg-warning-soft text-warning text-caption px-4 py-2" role="status">
      <WifiOff size={16} aria-hidden /> You're offline. Showing statuses saved at {cachedAt}.
    </div>
  )
}

export function SkeletonCard() {
  return (
    <Card className="space-y-3" aria-hidden>
      <div className="skeleton h-5 w-3/4" />
      <div className="skeleton h-4 w-1/2" />
      <div className="skeleton h-6 w-28 rounded-pill" />
      <div className="skeleton h-4 w-2/3" />
    </Card>
  )
}

export function StateBlock({ icon: Icon, title, text, children }) {
  return (
    <div className="flex flex-col items-center text-center gap-3 px-6 py-10">
      <div className="w-16 h-16 rounded-full bg-primary-soft grid place-items-center"><Icon size={32} className="text-primary" aria-hidden /></div>
      <h2 className="text-h2">{title}</h2>
      <p className="text-body text-ink-muted">{text}</p>
      <div className="w-full flex flex-col gap-2 pt-2">{children}</div>
    </div>
  )
}
