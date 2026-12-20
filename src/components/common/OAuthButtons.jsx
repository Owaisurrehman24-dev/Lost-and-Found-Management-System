import { useState } from 'react';
import { Github } from 'lucide-react';
import { signInWithProvider } from '../../services/authService';
import { ENABLE_OAUTH } from '../../utils/config';
import Alert from './Alert';

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-4 w-4" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z" />
      <path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
    </svg>
  );
}

// "Continue with Google / GitHub". Disabled unless VITE_ENABLE_OAUTH=true and Supabase is configured.
export default function OAuthButtons() {
  const [error, setError] = useState('');

  async function handleClick(provider) {
    setError('');
    try {
      await signInWithProvider(provider);
    } catch (err) {
      setError(err.message);
    }
  }

  const buttonClass = 'btn btn-secondary w-full !border-slate-200 !text-slate-700 hover:!bg-slate-50';

  return (
    <div className="space-y-2.5">
      <button type="button" className={buttonClass} disabled={!ENABLE_OAUTH} onClick={() => handleClick('google')}>
        <GoogleIcon /> Continue with Google
      </button>
      <button type="button" className={buttonClass} disabled={!ENABLE_OAUTH} onClick={() => handleClick('github')}>
        <Github className="h-4 w-4" /> Continue with GitHub
      </button>
      {!ENABLE_OAUTH && (
        <p className="text-center text-xs text-slate-400">Social login is not configured yet.</p>
      )}
      <Alert type="error">{error}</Alert>
    </div>
  );
}
