import { Compass, CircleUser, FlaskConical, House } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const items = [
  { id: 'home', label: 'Home', Icon: House, to: '/' },
  { id: 'explore', label: 'Explore', Icon: Compass, to: '/explore' },
  { id: 'myapp', label: 'My App', Icon: FlaskConical, to: '/applications' },
  { id: 'profile', label: 'Profile', Icon: CircleUser, to: '/profile' },
];

/** Design System "Student navigation bar": active tab = primary colour + bold label. */
export default function NavBar({ active }) {
  const nav = useNavigate();
  return (
    <nav aria-label="Main" className="absolute inset-x-0 bottom-0 flex h-16 border-t border-ds-line bg-surface">
      {items.map(({ id, label, Icon, to }) => (
        <button key={id} type="button" onClick={() => nav(to)} aria-current={active === id ? 'page' : undefined}
          className={`flex flex-1 flex-col items-center justify-center gap-1 text-[13px] ${active === id ? 'font-bold text-ds-primary' : 'text-ds-muted'}`}>
          <Icon size={22} aria-hidden="true" />
          {label}
        </button>
      ))}
    </nav>
  );
}
