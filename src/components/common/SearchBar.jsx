import { Search } from 'lucide-react';

// A search box. With `withButton` it also shows the blue Search button (used on the landing page).
// Pressing Enter (or the button) calls onSubmit.
export default function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search for items...',
  withButton = false,
  className = '',
  label = 'Search',
}) {
  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        if (onSubmit) onSubmit(value);
      }}
      className={`flex items-center rounded-full border border-slate-200 bg-white shadow-card focus-within:ring-2 focus-within:ring-brand-200 ${className}`}
    >
      <Search className="ml-4 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={label}
        className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none"
      />
      {withButton && (
        <button type="submit" className="m-1 rounded-full bg-brand-600 px-6 py-2 text-sm font-semibold text-white hover:bg-brand-700">
          Search
        </button>
      )}
    </form>
  );
}
