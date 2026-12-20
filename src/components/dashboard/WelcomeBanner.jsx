import { Search, MapPin } from 'lucide-react';
import { getFirstName } from '../../utils/format';

// The light blue "Welcome back, Noor!" card at the top of the dashboard.
export default function WelcomeBanner({ name }) {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-100 to-brand-50 p-6 shadow-card sm:p-8">
      <h1 className="text-xl font-bold sm:text-2xl">Welcome back, {getFirstName(name)}! <span aria-hidden="true">👋</span></h1>
      <p className="mt-1 max-w-md text-sm text-slate-600">Together we can bring lost items home.</p>
      <div className="pointer-events-none absolute -bottom-4 right-4 hidden items-end gap-2 text-brand-400 sm:flex" aria-hidden="true">
        <Search className="h-20 w-20" strokeWidth={1.5} />
        <MapPin className="mb-6 h-10 w-10 text-brand-600" strokeWidth={1.75} />
      </div>
    </section>
  );
}
