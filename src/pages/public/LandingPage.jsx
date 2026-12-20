import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Zap, Users, Search, PlusCircle, Handshake, ChevronRight } from 'lucide-react';
import SearchBar from '../../components/common/SearchBar';
import HeroIllustration from '../../components/common/HeroIllustration';
import Button from '../../components/common/Button';

const TRUST = [
  { icon: ShieldCheck, label: 'Trusted Community' },
  { icon: Zap, label: 'Real-Time Updates' },
  { icon: Users, label: 'Safe & Secure' },
];

const STEPS = [
  { icon: Search, title: 'Search', text: 'Look through posts from your community to see if your item has been found.' },
  { icon: PlusCircle, title: 'Post Item', text: 'Report something you lost or found, with a photo and the place and date.' },
  { icon: Handshake, title: 'Connect', text: 'Help the item find its way back to its owner.' },
];

export default function LandingPage() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function handleSearch(value) {
    const q = value.trim();
    navigate(q ? `/browse?q=${encodeURIComponent(q)}` : '/browse');
  }

  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 md:grid-cols-2 md:py-16">
        <div>
          <span className="inline-block rounded-full bg-brand-100 px-4 py-1 text-xs font-semibold text-brand-700">
            Community Lost &amp; Found Board
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Lost<span className="text-brand-600">And</span>Found
          </h1>
          <p className="mt-4 text-lg font-medium text-slate-700">
            Lost something? Found something?
            <br />
            Let&apos;s help our community reunite!
          </p>
          <SearchBar
            value={query}
            onChange={setQuery}
            onSubmit={handleSearch}
            withButton
            className="mt-6 max-w-md"
            label="Search for lost or found items"
          />
          <ul className="mt-8 grid max-w-md grid-cols-3 gap-3">
            {TRUST.map(({ icon: Icon, label }) => (
              <li key={label} className="flex flex-col items-center gap-2 text-center text-xs font-medium text-slate-600">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-600 shadow-card">
                  <Icon className="h-5 w-5" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto w-full max-w-md md:max-w-none">
          <HeroIllustration className="h-auto w-full drop-shadow-xl" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h2 className="text-center text-2xl font-bold">How It Works</h2>
        <div className="mt-8 flex flex-col items-center gap-6 md:flex-row md:items-start md:justify-center">
          {STEPS.map(({ icon: Icon, title, text }, index) => (
            <div key={title} className="flex flex-col items-center md:flex-row md:items-start">
              <div className="flex w-64 flex-col items-center text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-brand-600 shadow-card">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-slate-500">{text}</p>
              </div>
              {index < STEPS.length - 1 && (
                <ChevronRight className="mt-5 hidden h-6 w-6 text-brand-300 md:block" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
        <div className="mt-10 flex justify-center gap-3">
          <Button to="/register">Get Started</Button>
          <Button to="/browse" variant="secondary">
            Browse Items
          </Button>
        </div>
      </section>
    </>
  );
}
