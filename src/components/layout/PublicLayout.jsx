import { Outlet } from 'react-router-dom';
import PublicNavbar from './PublicNavbar';
import Footer from './Footer';
import DemoBanner from '../common/DemoBanner';

// Page frame for visitors: banner + navbar + page + footer.
// contained=true adds a centred max-width wrapper (used by Browse and Item Details).
export default function PublicLayout({ contained = false }) {
  return (
    <div className="flex min-h-screen flex-col">
      <DemoBanner />
      <PublicNavbar />
      <main className="flex-1">
        {contained ? (
          <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
            <Outlet />
          </div>
        ) : (
          <Outlet />
        )}
      </main>
      <Footer />
    </div>
  );
}
