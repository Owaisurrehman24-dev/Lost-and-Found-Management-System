import { MapPin, Calendar, ArrowRight } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import ItemImage from '../common/ItemImage';
import Button from '../common/Button';
import { formatDate } from '../../utils/format';

// One post in the grid: photo, Lost/Found badge, title, location, date, and a View Details button.
export default function ItemCard({ item }) {
  return (
    <article className="card flex flex-col overflow-hidden transition duration-200 hover:-translate-y-1 hover:shadow-soft">
      <div className="relative">
        <ItemImage src={item.imageUrl} alt={item.title} category={item.category} className="h-44 w-full" />
        <StatusBadge type={item.type} status={item.status} className="absolute right-3 top-3 shadow" />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="truncate text-base font-semibold">{item.title}</h3>
        <p className="mt-2 flex items-center gap-2 text-xs text-slate-500">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{item.location}</span>
        </p>
        <p className="mt-1 flex items-center gap-2 text-xs text-slate-500">
          <Calendar className="h-3.5 w-3.5 shrink-0" />
          {formatDate(item.eventDate)}
        </p>
        <Button to={`/items/${item.id}`} variant="secondary" size="sm" className="mt-4 w-full">
          View Details <ArrowRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    </article>
  );
}
