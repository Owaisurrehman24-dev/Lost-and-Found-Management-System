import { Link } from 'react-router-dom';
import Logo from '../common/Logo';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-brand-100 bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-slate-500">
            Find · Return · Reconnect. A community board that helps people get their belongings back.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Explore</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-500">
            <li><Link to="/browse" className="hover:text-brand-600">Browse items</Link></li>
            <li><Link to="/register" className="hover:text-brand-600">Create an account</Link></li>
            <li><Link to="/about" className="hover:text-brand-600">About</Link></li>
            <li><Link to="/contact" className="hover:text-brand-600">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Community</h3>
          <p className="mt-3 text-sm text-slate-500">
            Together We Find! Post what you lost or found, and help a neighbour reconnect with their things.
          </p>
        </div>
      </div>
      <div className="border-t border-brand-100 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} LostAndFound. Because every item has a story.
      </div>
    </footer>
  );
}
