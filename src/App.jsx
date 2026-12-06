import { HashRouter, Route, Routes } from 'react-router-dom';
import Placeholder from './screens/Placeholder.jsx';
import S01Splash from './screens/m1/S01Splash.jsx';
import S02Register from './screens/m1/S02Register.jsx';
import S03Onboarding from './screens/m1/S03Onboarding.jsx';
import S04Home from './screens/m2/S04Home.jsx';
import S05Explore from './screens/m2/S05Explore.jsx';
import S06Details from './screens/m2/S06Details.jsx';
import S10Submitted from './screens/m1/S10Submitted.jsx';

export default function App() {
  return (
    <HashRouter>
      <div className="flex min-h-screen flex-col items-center gap-4 py-6">
        <Routes>
          <Route path="/" element={<S01Splash />} />
          <Route path="/register" element={<S02Register />} />
          <Route path="/onboarding" element={<S03Onboarding />} />
          <Route path="/submitted" element={<S10Submitted />} />
          <Route path="/home" element={<S04Home />} />
          <Route path="/explore" element={<S05Explore />} />
          <Route path="/project/:id" element={<S06Details />} />
          <Route path="*" element={<Placeholder />} />
        </Routes>
      </div>
    </HashRouter>
  );
}
