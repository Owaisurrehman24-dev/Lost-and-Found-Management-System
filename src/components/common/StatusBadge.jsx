// The small coloured label on item cards: Lost (blue), Found (green), Resolved (grey).
export default function StatusBadge({ type, status, className = '' }) {
  let label = 'Lost';
  let colors = 'bg-brand-600 text-white';
  if (status === 'resolved') {
    label = 'Resolved';
    colors = 'bg-slate-500 text-white';
  } else if (type === 'found') {
    label = 'Found';
    colors = 'bg-green-600 text-white';
  }
  return (
    <span className={`inline-block rounded-full px-3 py-0.5 text-xs font-semibold ${colors} ${className}`}>
      {label}
    </span>
  );
}
