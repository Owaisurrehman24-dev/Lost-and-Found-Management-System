import { ArrowRight, Inbox, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import WelcomeBanner from '../../components/dashboard/WelcomeBanner';
import ItemGrid from '../../components/items/ItemGrid';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import Alert from '../../components/common/Alert';
import useAuth from '../../hooks/useAuth';
import useItems from '../../hooks/useItems';

// The dashboard home: welcome banner + the 4 newest posts (updates live).
export default function HomePage() {
  const { user } = useAuth();
  const { items, loading, error, refresh } = useItems({ pageSize: 4 });

  return (
    <div className="space-y-8">
      <WelcomeBanner name={user?.fullName || user?.email} />

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Recent Posts</h2>
          <Link to="/browse" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:underline">
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {error ? (
          <div className="space-y-3">
            <Alert type="error">{error}</Alert>
            <Button variant="secondary" size="sm" onClick={refresh}>
              <AlertCircle className="h-4 w-4" /> Try again
            </Button>
          </div>
        ) : !loading && items.length === 0 ? (
          <EmptyState
            icon={Inbox}
            title="No posts yet"
            message="Be the first to post a lost or found item."
            action={<Button to="/post/new">Post an Item</Button>}
          />
        ) : (
          <ItemGrid items={items} loading={loading} skeletonCount={4} />
        )}
      </section>
    </div>
  );
}
