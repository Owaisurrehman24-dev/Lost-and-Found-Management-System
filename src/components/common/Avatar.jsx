import { getInitials } from '../../utils/format';

// A round avatar showing the person's initials (profile photos are not part of Release 1).
export default function Avatar({ name, className = 'h-10 w-10 text-sm' }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 font-semibold text-white ${className}`}
      aria-hidden="true"
    >
      {getInitials(name)}
    </span>
  );
}
