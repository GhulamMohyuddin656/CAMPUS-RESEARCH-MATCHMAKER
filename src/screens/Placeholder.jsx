// Stand-in for screens built by other members. Replace with their components.
import { useLocation, useNavigate } from 'react-router-dom'
import { TopBar, BottomNav, Button, StateBlock } from '../components/ui'
import { Construction, CheckCircle2 } from 'lucide-react'

export default function Placeholder({ title, screen, owner, role = 'student', active, links = [] }) {
  const nav = useNavigate()
  return (
    <div className="phone">
      <TopBar title={title} />
      <main className="flex-1 overflow-y-auto">
        <StateBlock icon={Construction} title={`${screen} ${title}`} text={`This screen is built by ${owner}.`}>
          {links.map(([label, to]) => <Button key={to} variant="secondary" onClick={() => nav(to)}>{label}</Button>)}
        </StateBlock>
      </main>
      <BottomNav role={role} active={active} />
    </div>
  )
}

// Minimal S-10 so T1 can be demoed end to end until Member 1 adds the real one.
export function Submitted() {
  const nav = useNavigate()
  const { state } = useLocation()
  return (
    <div className="phone">
      <TopBar title="Application Submitted" />
      <main className="flex-1">
        <StateBlock icon={CheckCircle2} title="Application Submitted"
          text={`Your application${state?.title ? ` to “${state.title}”` : ''} was sent to ${state?.supervisor || 'the professor'}. Status: Submitted. (S-10 placeholder – Member 1)`}>
          <Button onClick={() => nav('/applications')}>View My Application</Button>
          <Button variant="secondary" onClick={() => nav('/')}>Back to Home</Button>
        </StateBlock>
      </main>
      <BottomNav active="Explore" />
    </div>
  )
}
