import { Mail } from 'lucide-react';
import { CONTACT_EMAIL } from '../../utils/config';

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold">Contact</h1>
      <div className="card mt-6 flex items-start gap-4 p-6">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
          <Mail className="h-5 w-5" />
        </span>
        <div>
          <h2 className="font-semibold">Questions about the platform?</h2>
          {CONTACT_EMAIL ? (
            <p className="mt-1 text-sm text-slate-600">
              Email us at{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-brand-600 hover:underline">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          ) : (
            <p className="mt-1 text-sm text-slate-600">
              A support contact has not been configured yet. Set VITE_CONTACT_EMAIL in your .env file to show it here.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
