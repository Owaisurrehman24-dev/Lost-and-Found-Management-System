import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import SearchBar from '../../components/common/SearchBar';
import SelectField from '../../components/common/SelectField';
import ItemGrid from '../../components/items/ItemGrid';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import Alert from '../../components/common/Alert';
import useItems from '../../hooks/useItems';
import useDebounce from '../../hooks/useDebounce';
import { CATEGORIES } from '../../utils/config';

const TYPE_TABS = [
  { value: 'all', label: 'All' },
  { value: 'lost', label: 'Lost' },
  { value: 'found', label: 'Found' },
];

// Browse everything: keyword search + Lost/Found filter + category filter + Load more.
// The filters are kept in the address bar (?q=...&type=...), so links can be shared.
export default function BrowsePage() {
  const [params, setParams] = useSearchParams();
  const urlQuery = params.get('q') || '';
  const type = TYPE_TABS.some((t) => t.value === params.get('type')) ? params.get('type') : 'all';
  const category = CATEGORIES.includes(params.get('category')) ? params.get('category') : 'all';

  const [searchInput, setSearchInput] = useState(urlQuery);
  const debouncedSearch = useDebounce(searchInput, 350);
  const lastPushed = useRef(urlQuery);

  // typing -> (after a short pause) -> address bar
  useEffect(() => {
    if (debouncedSearch === lastPushed.current) return;
    lastPushed.current = debouncedSearch;
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (debouncedSearch.trim()) next.set('q', debouncedSearch.trim());
        else next.delete('q');
        return next;
      },
      { replace: true }
    );
  }, [debouncedSearch, setParams]);

  // address bar changed from outside (e.g. the top search bar) -> update the input
  useEffect(() => {
    if (urlQuery !== lastPushed.current) {
      lastPushed.current = urlQuery;
      setSearchInput(urlQuery);
    }
  }, [urlQuery]);

  function updateParam(name, value) {
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value && value !== 'all') next.set(name, value);
        else next.delete(name);
        return next;
      },
      { replace: true }
    );
  }

  function clearFilters() {
    lastPushed.current = '';
    setSearchInput('');
    setParams({}, { replace: true });
  }

  const { items, total, loading, error, hasMore, loadMore, refresh } = useItems({
    search: urlQuery,
    type,
    category,
  });

  const filtersActive = Boolean(urlQuery) || type !== 'all' || category !== 'all';

  return (
    <div>
      <h1 className="text-2xl font-bold">Browse Items</h1>
      <p className="mt-1 text-sm text-slate-500">Search through lost and found posts from your community.</p>

      <div className="mt-6 space-y-4">
        <SearchBar
          value={searchInput}
          onChange={setSearchInput}
          onSubmit={(value) => {
            lastPushed.current = value;
            updateParam('q', value.trim());
          }}
          placeholder="Search by title, place or keyword..."
          label="Search items"
          className="max-w-xl"
        />
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div role="group" aria-label="Filter by type" className="flex gap-2">
            {TYPE_TABS.map((tab) => (
              <button
                key={tab.value}
                type="button"
                aria-pressed={type === tab.value}
                onClick={() => updateParam('type', tab.value)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  type === tab.value ? 'bg-brand-600 text-white shadow-card' : 'bg-white text-slate-600 hover:bg-brand-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <SelectField
            id="browse-category"
            label="Category"
            placeholder="All categories"
            options={CATEGORIES}
            value={category === 'all' ? '' : category}
            onChange={(e) => updateParam('category', e.target.value)}
            className="sm:w-56"
          />
        </div>
      </div>

      <div className="mt-6">
        {error ? (
          <div className="space-y-3">
            <Alert type="error">{error}</Alert>
            <Button variant="secondary" size="sm" onClick={refresh}>
              Try again
            </Button>
          </div>
        ) : !loading && items.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No items found"
            message={filtersActive ? 'Try different keywords or remove some filters.' : 'There are no posts yet. Be the first to post one!'}
            action={
              filtersActive ? (
                <Button variant="secondary" onClick={clearFilters}>
                  Clear filters
                </Button>
              ) : (
                <Button to="/post/new">Post an Item</Button>
              )
            }
          />
        ) : (
          <>
            {!loading && (
              <p className="mb-3 text-sm text-slate-500">
                Showing {items.length} of {total} {total === 1 ? 'item' : 'items'}
              </p>
            )}
            <ItemGrid items={items} loading={loading} />
            {hasMore && !loading && (
              <div className="mt-8 flex justify-center">
                <Button variant="secondary" onClick={loadMore}>
                  Load more
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
