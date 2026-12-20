import { FlaskConical } from 'lucide-react';
import { isSupabaseConfigured } from '../../utils/config';

// Reminds you that the app is running WITHOUT a real backend.
export default function DemoBanner() {
  if (isSupabaseConfigured) return null;
  return (
    <div className="flex items-center justify-center gap-2 bg-amber-100 px-4 py-1.5 text-center text-xs font-medium text-amber-900">
      <FlaskConical className="h-3.5 w-3.5 shrink-0" />
      <span>Demo mode: data is saved only in this browser (not in Supabase). Add your Supabase keys in .env to go live.</span>
    </div>
  );
}
