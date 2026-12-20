import { AlertCircle, CheckCircle2, Info } from 'lucide-react';

const TYPES = {
  error: { icon: AlertCircle, classes: 'border-red-200 bg-red-50 text-red-700' },
  success: { icon: CheckCircle2, classes: 'border-green-200 bg-green-50 text-green-700' },
  info: { icon: Info, classes: 'border-brand-200 bg-brand-50 text-brand-700' },
};

// A coloured message box. Renders nothing when there is no message.
export default function Alert({ type = 'info', children, className = '' }) {
  if (!children) return null;
  const { icon: Icon, classes } = TYPES[type];
  return (
    <div
      role={type === 'error' ? 'alert' : 'status'}
      className={`flex items-start gap-2 rounded-xl border px-3.5 py-3 text-sm ${classes} ${className}`}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <div>{children}</div>
    </div>
  );
}
