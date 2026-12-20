import Spinner from './Spinner';

export default function FullPageLoader({ message = 'Loading...' }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 text-brand-600">
      <Spinner className="h-8 w-8" />
      <p className="text-sm text-slate-500">{message}</p>
    </div>
  );
}
