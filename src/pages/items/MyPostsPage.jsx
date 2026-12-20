import { useMemo, useState } from 'react';
import { FileX2, Plus } from 'lucide-react';
import SearchBar from '../../components/common/SearchBar';
import MyPostRow from '../../components/items/MyPostRow';
import ConfirmModal from '../../components/common/ConfirmModal';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import Alert from '../../components/common/Alert';
import Spinner from '../../components/common/Spinner';
import useAuth from '../../hooks/useAuth';
import useToast from '../../hooks/useToast';
import useItems from '../../hooks/useItems';
import { deleteItem, markResolved } from '../../services/itemService';

// Only the logged-in user's own posts are loaded here.
export default function MyPostsPage() {
  const { user } = useAuth();
  const toast = useToast();
  const { items, loading, error, refresh } = useItems({ userId: user.id, pageSize: 500 });
  const [tab, setTab] = useState('all');
  const [search, setSearch] = useState('');
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [busyId, setBusyId] = useState(null);

  const counts = useMemo(
    () => ({
      all: items.length,
      lost: items.filter((i) => i.type === 'lost').length,
      found: items.filter((i) => i.type === 'found').length,
    }),
    [items]
  );

  const visible = useMemo(() => {
    const words = search.toLowerCase().split(/\s+/).filter(Boolean);
    return items
      .filter((i) => tab === 'all' || i.type === tab)
      .filter((i) => {
        const text = `${i.title} ${i.location} ${i.category} ${i.description}`.toLowerCase();
        return words.every((w) => text.includes(w));
      });
  }, [items, tab, search]);

  async function handleResolve(item) {
    setBusyId(item.id);
    try {
      await markResolved(item.id, user.id);
      toast.success(`"${item.title}" marked as resolved.`);
      await refresh();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusyId(null);
    }
  }

  async function handleConfirmDelete() {
    setDeleting(true);
    try {
      await deleteItem(toDelete, user.id);
      toast.success('Post deleted.');
      setToDelete(null);
      await refresh();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeleting(false);
    }
  }

  const tabs = [
    { value: 'all', label: `All (${counts.all})` },
    { value: 'lost', label: `Lost (${counts.lost})` },
    { value: 'found', label: `Found (${counts.found})` },
  ];

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold">My Posts</h1>
        <SearchBar value={search} onChange={setSearch} placeholder="Search my posts..." label="Search my posts" className="sm:w-72" />
      </div>

      <div role="group" aria-label="Filter my posts" className="mt-5 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.value}
            type="button"
            aria-pressed={tab === t.value}
            onClick={() => setTab(t.value)}
            className={`rounded-lg px-4 py-1.5 text-sm font-semibold transition ${
              tab === t.value ? 'bg-brand-600 text-white' : 'bg-white text-slate-600 hover:bg-brand-50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-5">
        {loading ? (
          <div className="flex justify-center py-16 text-brand-600"><Spinner className="h-8 w-8" /></div>
        ) : error ? (
          <div className="space-y-3">
            <Alert type="error">{error}</Alert>
            <Button variant="secondary" size="sm" onClick={refresh}>Try again</Button>
          </div>
        ) : items.length === 0 ? (
          <EmptyState
            icon={FileX2}
            title="You have no posts yet"
            message="Post a lost or found item to see it here."
            action={<Button to="/post/new"><Plus className="h-4 w-4" /> Post an Item</Button>}
          />
        ) : visible.length === 0 ? (
          <EmptyState icon={FileX2} title="No matching posts" message="Try a different search or filter." />
        ) : (
          <ul className="space-y-3">
            {visible.map((item) => (
              <MyPostRow key={item.id} item={item} busy={busyId === item.id} onDelete={setToDelete} onResolve={handleResolve} />
            ))}
          </ul>
        )}
      </div>

      <ConfirmModal
        open={Boolean(toDelete)}
        title="Delete this post?"
        message={toDelete ? `"${toDelete.title}" will be permanently deleted. This cannot be undone.` : ''}
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </div>
  );
}
