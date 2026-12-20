import { CheckCircle2 } from 'lucide-react';

const FEATURES = [
  'Easy search and Lost / Found filters',
  'Post lost or found items with an optional photo',
  'Edit, delete or mark your own posts as resolved',
  'Live feed updates',
  'Works on phones, tablets and computers',
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold">About LostAndFound</h1>
      <p className="mt-4 text-slate-600">
        LostAndFound is a community board that connects people who have lost their belongings with people who
        have found them. Anyone can post what they lost or found, browse what others have posted, and help
        items return to their owners.
      </p>
      <h2 className="mt-8 text-xl font-semibold">What you can do</h2>
      <ul className="mt-4 space-y-3">
        {FEATURES.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-slate-600">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
            {feature}
          </li>
        ))}
      </ul>
      <p className="mt-8 font-semibold italic text-brand-600">Because every item has a story...</p>
    </div>
  );
}
