import { Routes, Route } from 'react-router-dom'
import ApplyToProject from './screens/ApplyToProject'
import MyApplications from './screens/MyApplications'
import ViewApplicants from './screens/ViewApplicants'
import FacultyDashboard from './screens/FacultyDashboard'
import CreatePosting from './screens/CreatePosting'
import PostingPublished from './screens/PostingPublished'
import { OfflinePage, ServerErrorPage } from './components/appwide'
import { TopBar, BottomNav } from './components/ui'
import Placeholder from './screens/Placeholder'
import S01Splash from './screens/m1/S01Splash'
import S02Register from './screens/m1/S02Register'
import S03Onboarding from './screens/m1/S03Onboarding'
import S10Submitted from './screens/m1/S10Submitted'
import S04Home from './screens/m2/S04Home'
import S05Explore from './screens/m2/S05Explore'
import S06Details from './screens/m2/S06Details'

// Member 1 / Member 2 screens render a phone frame plus a small "demo state" bar, stacked and centred.
const Ds = ({ children }) => <div className="flex flex-col items-center gap-4">{children}</div>

// Screen IDs follow the Phase 2 sitemap / Phase 3 screen list.
export default function App() {
  return (
    <div className="min-h-screen py-6 max-[400px]:py-0">
      <Routes>
        {/* Member 3 – Alyan Riaz (24F-0783) */}
        <Route path="/projects/:id/apply" element={<ApplyToProject />} />
        <Route path="/applications" element={<MyApplications />} />
        <Route path="/faculty/applicants" element={<ViewApplicants />} />

        {/* Member 1 – Ghulam Mohyuddin (24F-0713): start the demo at /login */}
        <Route path="/login" element={<Ds><S01Splash /></Ds>} />
        <Route path="/register" element={<Ds><S02Register /></Ds>} />
        <Route path="/onboarding" element={<Ds><S03Onboarding /></Ds>} />
        <Route path="/submitted" element={<Ds><S10Submitted /></Ds>} />
        {/* Member 2 – M. Suleman (24F-0682) */}
        <Route path="/" element={<Ds><S04Home /></Ds>} />
        <Route path="/explore" element={<Ds><S05Explore /></Ds>} />
        <Route path="/projects/:id" element={<Ds><S06Details /></Ds>} />
        {/* Member 4 – Aitzaz Ali (24F-0711) */}
        <Route path="/faculty" element={<FacultyDashboard />} />
        <Route path="/faculty/create" element={<CreatePosting />} />
        <Route path="/faculty/published" element={<PostingPublished />} />
        <Route path="/appwide/offline" element={<Shell title="Explore Projects" active="Explore"><OfflinePage onRetry={() => window.location.reload()} /></Shell>} />
        <Route path="/appwide/server-error" element={<Shell title="My Applications" active="My App"><ServerErrorPage onRetry={() => window.location.reload()} /></Shell>} />
        <Route path="/profile" element={<Placeholder screen="—" title="Profile & Settings" owner="the team" active="Profile" />} />
      </Routes>
    </div>
  )
}

function Shell({ title, active, children }) {
  return (
    <div className="phone">
      <TopBar title={title} />
      <main className="flex-1 overflow-y-auto">{children}</main>
      <BottomNav active={active} />
    </div>
  )
}
