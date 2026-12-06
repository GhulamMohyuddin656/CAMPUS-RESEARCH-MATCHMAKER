// S-12 Research Posting Published (Task T2 end). Built by Member 4 (Aitzaz Ali, 24F-0711).
// States: published (new posting) and updated (after editing a live posting).
import { useLocation, useNavigate } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { TopBar, BottomNav, Button, StatusBadge } from '../components/ui'

export default function PostingPublished() {
  const nav = useNavigate()
  const { state } = useLocation()
  const title = state?.title || 'Crop Disease Detection Using ML'
  const updated = state?.updated || new URLSearchParams(window.location.search).get('state') === 'updated'
  return (
    <div className="phone">
      <TopBar title="Posting Published" />
      <main className="flex-1 overflow-y-auto px-4 pt-14 pb-6 flex flex-col items-center text-center gap-4" aria-live="polite">
        <div className="w-20 h-20 rounded-full bg-success-soft grid place-items-center"><CheckCircle2 size={44} className="text-success" aria-hidden /></div>
        <h2 className="text-h1">{updated ? 'Posting Updated' : 'Research Posting Published'}</h2>
        <p className="text-body text-ink-muted">
          {updated ? `Your changes to “${title}” are live. Students who already applied keep their applications.` : `“${title}” is now live in Explore Projects. Students can search, filter and apply.`}
        </p>
        <StatusBadge status="Active" label={updated ? 'Published · updated just now' : 'Published'} />
        <div className="w-full text-left rounded-card border border-line bg-surface p-4">
          <p className="text-caption font-semibold">What happens next</p>
          <p className="text-caption text-ink-muted">New applicants appear on your dashboard, best skill match first. You can edit or close the posting at any time.</p>
        </div>
        <Button className="w-full" onClick={() => nav('/faculty')}>View My Postings</Button>
        <Button variant="secondary" className="w-full" onClick={() => nav('/faculty/create')}>Create another posting</Button>
      </main>
      <BottomNav role="faculty" active="Dashboard" />
    </div>
  )
}
