import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Menu, Bell } from 'lucide-react';
import SearchBar from '../common/SearchBar';
import Avatar from '../common/Avatar';
import useAuth from '../../hooks/useAuth';
import useToast from '../../hooks/useToast';

// The white bar at the top of dashboard pages: menu button, global search, bell and avatar.
export default function Topbar({ onMenuClick }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { user } = useAuth();
  const toast = useToast();

  function handleSearch(value) {
    const q = value.trim();
    navigate(q ? `/browse?q=${encodeURIComponent(q)}` : '/browse');
  }

  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-brand-100 bg-white/90 px-4 py-3 backdrop-blur sm:px-8">
      <button type="button" onClick={onMenuClick} className="rounded-lg p-2 text-navy-900 lg:hidden" aria-label="Open menu">
        <Menu className="h-6 w-6" />
      </button>
      <SearchBar
        value={query}
        onChange={setQuery}
        onSubmit={handleSearch}
        placeholder="Search for items..."
        className="max-w-md flex-1"
        label="Search all items"
      />
      <div className="ml-auto flex items-center gap-3">
        <button
          type="button"
          onClick={() => toast.info('Notifications are not part of Release 1 yet. New posts appear live in your feed.')}
          className="rounded-full p-2 text-brand-600 hover:bg-brand-50"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
        </button>
        <Link to="/profile" aria-label="Your profile">
          <Avatar name={user?.fullName || user?.email} />
        </Link>
      </div>
    </header>
  );
}
