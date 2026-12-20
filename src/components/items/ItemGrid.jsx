import ItemCard from './ItemCard';

function SkeletonCard() {
  return (
    <div className="card animate-pulse overflow-hidden" aria-hidden="true">
      <div className="h-44 bg-brand-100" />
      <div className="space-y-3 p-4">
        <div className="h-4 w-2/3 rounded bg-brand-100" />
        <div className="h-3 w-1/2 rounded bg-brand-50" />
        <div className="h-3 w-1/3 rounded bg-brand-50" />
        <div className="h-8 rounded-xl bg-brand-50" />
      </div>
    </div>
  );
}

// Responsive grid of ItemCards (1 column on phones, up to 3 on desktop).
// While loading it shows grey placeholder cards.
export default function ItemGrid({ items, loading = false, skeletonCount = 6 }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {loading
        ? Array.from({ length: skeletonCount }, (_, i) => <SkeletonCard key={i} />)
        : items.map((item) => <ItemCard key={item.id} item={item} />)}
    </div>
  );
}
