import { Link } from 'react-router-dom';

// The magnifier + pin icon. Uses "currentColor" so it can be blue or white.
export function LogoMark({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="15" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="4" />
      <path d="M31 31l12 12" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path
        d="M20 10a7 7 0 0 0-7 7c0 5 7 12 7 12s7-7 7-12a7 7 0 0 0-7-7z"
        fill="currentColor"
      />
      <circle cx="20" cy="17" r="2.6" fill="#ffffff" />
    </svg>
  );
}

// variant: "dark" (on light backgrounds) or "light" (on the navy sidebar)
export default function Logo({ to = '/', variant = 'dark', size = 'md' }) {
  const isLight = variant === 'light';
  const textSize = size === 'lg' ? 'text-3xl' : size === 'sm' ? 'text-lg' : 'text-xl';
  const iconSize = size === 'lg' ? 'h-11 w-11' : size === 'sm' ? 'h-7 w-7' : 'h-9 w-9';

  return (
    <Link to={to} className="inline-flex items-center gap-2" aria-label="LostAndFound home">
      <LogoMark className={`${iconSize} ${isLight ? 'text-white' : 'text-brand-600'}`} />
      <span className={`${textSize} font-bold tracking-tight ${isLight ? 'text-white' : 'text-navy-900'}`}>
        Lost<span className={isLight ? 'text-brand-300' : 'text-brand-600'}>And</span>Found
      </span>
    </Link>
  );
}
