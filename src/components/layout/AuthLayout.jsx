import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Logo from '../common/Logo';
import DemoBanner from '../common/DemoBanner';

// Centered white card on a light blue background, used by Login, Sign Up, and password pages.
export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="flex min-h-screen flex-col">
      <DemoBanner />
      <div className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-brand-600">
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
          <div className="rounded-3xl bg-white p-7 shadow-soft sm:p-9">
            <div className="mb-6 text-center">
              <div className="mb-4 flex justify-center">
                <Logo />
              </div>
              <h1 className="text-2xl font-bold">{title}</h1>
              {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
            </div>
            {children}
            {footer && <div className="mt-6 text-center text-sm text-slate-500">{footer}</div>}
          </div>
          <p className="mt-6 text-center font-semibold italic text-brand-600">Together We Find!</p>
        </div>
      </div>
    </div>
  );
}
