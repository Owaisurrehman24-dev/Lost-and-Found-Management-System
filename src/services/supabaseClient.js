import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_ANON_KEY, isSupabaseConfigured } from '../utils/config';
import { rememberMeStorage } from '../utils/sessionStorageAdapter';

// The ANON key is designed to be public: it is safe in browser code ONLY because
// Row Level Security (RLS) in the database protects the data.
// NEVER put the "service_role" key here.
let supabase = null;

if (isSupabaseConfigured) {
  supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      storage: rememberMeStorage,
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });
}

// null when running in demo mode
export default supabase;
