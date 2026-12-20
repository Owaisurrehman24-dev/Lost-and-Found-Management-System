import { Pencil, Trash2, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import ItemImage from '../common/ItemImage';
import StatusBadge from '../common/StatusBadge';
import Button from '../common/Button';
import { formatDate } from '../../utils/format';

// One row on the "My Posts" page with Edit, Delete and Mark Resolved buttons.
export default function MyPostRow({ item, busy, onDelete, onResolve }) {
  const resolved = item.status === 'resolved';
  return (
    <li className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
      <Link to={`/items/${item.id}`} className="flex flex-1 items-center gap-4 min-w-0">
        <ItemImage
          src={item.imageUrl}
          alt={item.title}
          category={item.category}
          className="h-16 w-16 shrink-0 rounded-xl"
          iconSize="h-7 w-7"
        />
        <div className="min-w-0">
          <h3 className="truncate font-semibold text-navy-900">{item.title}</h3>
          <p className="truncate text-xs text-slate-500">
            {item.location} · {formatDate(item.eventDate)}
          </p>
        </div>
      </Link>

      <StatusBadge type={item.type} status={item.status} className="self-start sm:self-center" />

      <div className="flex flex-wrap gap-2">
        <Button to={`/posts/${item.id}/edit`} variant="secondary" size="sm">
          <Pencil className="h-3.5 w-3.5" /> Edit
        </Button>
        <Button variant="danger" size="sm" onClick={() => onDelete(item)} disabled={busy}>
          <Trash2 className="h-3.5 w-3.5" /> Delete
        </Button>
        {resolved ? (
          <span className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3.5 py-1.5 text-xs font-semibold text-slate-500">
            <CheckCircle2 className="h-3.5 w-3.5" /> Resolved
          </span>
        ) : (
          <Button variant="success" size="sm" onClick={() => onResolve(item)} disabled={busy}>
            <CheckCircle2 className="h-3.5 w-3.5" /> Mark Resolved
          </Button>
        )}
      </div>
    </li>
  );
}
