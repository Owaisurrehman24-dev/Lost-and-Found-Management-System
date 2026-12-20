import { Loader2 } from 'lucide-react';

// A small spinning circle. Use it while something is loading.
export default function Spinner({ className = 'h-5 w-5', label = 'Loading' }) {
  return <Loader2 className={`animate-spin ${className}`} role="status" aria-label={label} />;
}
