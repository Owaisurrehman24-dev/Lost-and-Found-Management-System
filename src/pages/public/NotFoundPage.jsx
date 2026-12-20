import { Compass } from 'lucide-react';
import Logo from '../../components/common/Logo';
import Button from '../../components/common/Button';

// Shown for any address that does not exist (404).
export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <Logo />
      <div className="mt-10 flex h-20 w-20 items-center justify-center rounded-full bg-brand-100 text-brand-600">
        <Compass className="h-10 w-10" />
      </div>
      <h1 className="mt-6 text-5xl font-bold text-brand-600">404</h1>
      <p className="mt-2 text-lg font-semibold text-navy-900">Page not found</p>
      <p className="mt-1 max-w-sm text-sm text-slate-500">
        We looked everywhere, but this page seems to be lost. Let&apos;s help you find your way back.
      </p>
      <div className="mt-6 flex gap-3">
        <Button to="/">Go Home</Button>
        <Button to="/browse" variant="secondary">
          Browse Items
        </Button>
      </div>
    </div>
  );
}
