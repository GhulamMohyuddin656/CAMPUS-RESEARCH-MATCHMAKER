import { useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/Button.jsx';
import NavBar from '../components/NavBar.jsx';
import PhoneFrame from '../components/PhoneFrame.jsx';
import TopBar from '../components/TopBar.jsx';

const NAMES = { '/home': ['Home', 'home'], '/explore': ['Explore', 'explore'], '/my-applications': ['My Applications', 'myapp'], '/profile': ['Profile', 'profile'] };

/** Stand-in for screens built by other members (S-04 Home, S-05 Explore, S-11 My Applications, Profile). */
export default function Placeholder() {
  const { pathname } = useLocation();
  const nav = useNavigate();
  const [name, tab] = NAMES[pathname] ?? ['Not found', null];
  return (
    <PhoneFrame>
      <TopBar title={name} />
      <div className="px-6 pt-10 text-center">
        <p className="text-base text-muted">This screen is built by another group member and is connected here in the final app.</p>
        <div className="mt-6"><Button variant="secondary" onClick={() => nav('/')}>Back to Log in</Button></div>
      </div>
      {tab && <NavBar active={tab} />}
    </PhoneFrame>
  );
}
