import { useState } from 'react';
import { Lock, Eye, EyeOff } from 'lucide-react';
import TextField from './TextField';

// Password input with a show/hide eye button.
export default function PasswordField({ id = 'password', label = 'Password', ...props }) {
  const [visible, setVisible] = useState(false);
  return (
    <TextField
      id={id}
      label={label}
      icon={Lock}
      type={visible ? 'text' : 'password'}
      rightSlot={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="rounded-lg p-1.5 text-slate-400 hover:text-brand-600"
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      }
      {...props}
    />
  );
}
