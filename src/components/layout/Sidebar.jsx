import { NavLink, useNavigate } from 'react-router-dom';
import { Home, Search, PlusCircle, ListChecks, User, Settings, LogOut, X } from 'lucide-react';
import Logo from '../common/Logo';
import useAuth from '../../hooks/useAuth';
import useToast from '../../hooks/useToast';
import useOnlineStatus from '../../hooks/useOnlineStatus';
import { isSupabaseConfigured } from '../../utils/config';

const LINKS = [
  { to: '/dashboard', label: 'Home', icon: Home, end: true },
  { to: '/browse', label: 'Browse Items', icon: Search },
  { to: '/post/new', label: 'Post Item', icon: PlusCircle },
  { to: '/my-posts', label: 'My Posts', icon: ListChecks },
  { to: '/profile', label: 'Profile', icon: User },
  { to: '/settings', label: 'Settings', icon: Settings },
];

// The dark navy sidebar. On small screens it slides in as a drawer (open / onClose).
export default function Sidebar({ open, onClose }) {
  const { signOut } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const online = useOnlineStatus();

  async function handleLogout() {
    try {
      await signOut();
      toast.info('You have been logged out.');
      navigate('/', { replace: true });
    } catch (err) {
      toast.error(err.message);
    }
  }

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
      isActive ? 'bg-brand-600 text-white shadow-card' : 'text-blue-100 hover:bg-white/10'
    }`;

  return (
    <>
      {open && <div className="fixed inset-0 z-40 bg-navy-900/50 lg:hidden" onClick={onClose} aria-hidden="true" />}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-navy-900 px-4 py-5 transition-transform duration-200 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Sidebar"
      >
        <div className="mb-6 flex items-center justify-between px-2">
          <Logo to="/dashboard" variant="light" size="sm" />
          <button type="button" onClick={onClose} className="rounded-lg p-1 text-blue-100 lg:hidden" aria-label="Close menu">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1" aria-label="Dashboard">
          {LINKS.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={linkClass} onClick={onClose}>
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-blue-100 transition hover:bg-white/10"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </nav>

        <div
          className={`mt-4 flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium ${
            online ? 'bg-green-500/15 text-green-300' : 'bg-red-500/15 text-red-300'
          }`}
        >
          <span className={`h-2 w-2 rounded-full ${online ? 'bg-green-400' : 'bg-red-400'}`} />
          {!online ? 'Offline' : isSupabaseConfigured ? 'Online' : 'Online · Demo mode'}
        </div>
      </aside>
    </>
  );
}
