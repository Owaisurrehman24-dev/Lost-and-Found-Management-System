import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, MapPin, Calendar, User, MessageCircle, Link2, Facebook, Twitter, Pencil, SearchX } from 'lucide-react';
import ItemImage from '../../components/common/ItemImage';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';
import Alert from '../../components/common/Alert';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import ContactModal from '../../components/items/ContactModal';
import useAuth from '../../hooks/useAuth';
import useToast from '../../hooks/useToast';
import { getItem } from '../../services/itemService';
import { formatDate } from '../../utils/format';

export default function ItemDetailsPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const toast = useToast();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    getItem(id)
      .then((found) => {
        if (active) setItem(found);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard.');
    } catch {
      toast.error('Could not copy the link. Please copy it from the address bar.');
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-20 text-brand-600">
        <Spinner className="h-8 w-8" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-lg space-y-4 py-10 text-center">
        <Alert type="error">{error}</Alert>
        <Button to="/browse" variant="secondary">Back to Browse</Button>
      </div>
    );
  }

  if (!item) {
    return (
      <EmptyState
        icon={SearchX}
        title="Item not found"
        message="This post may have been deleted or the link is incorrect."
        action={<Button to="/browse">Back to Browse</Button>}
      />
    );
  }

  const isOwner = user?.id === item.userId;
  const shareUrl = encodeURIComponent(window.location.href);
  const shareText = encodeURIComponent(`${item.type === 'lost' ? 'Lost' : 'Found'}: ${item.title}`);

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <Link to="/browse" className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-brand-600">
          <ArrowLeft className="h-4 w-4" /> Back to Browse
        </Link>
        {/* Visual placeholder only: bookmarking is not an approved Release 1 feature. */}
        <button
          type="button"
          disabled
          title="Bookmarks are not available yet"
          aria-label="Bookmark (not available yet)"
          className="rounded-xl border border-slate-200 bg-white p-2 text-slate-400"
        >
          <Bookmark className="h-5 w-5" />
        </button>
      </div>

      <div className="card grid gap-8 p-5 sm:p-8 md:grid-cols-2">
        <ItemImage
          src={item.imageUrl}
          alt={item.title}
          category={item.category}
          className="aspect-[4/3] w-full rounded-2xl"
          iconSize="h-20 w-20"
        />

        <div className="flex flex-col">
          <div>
            <StatusBadge type={item.type} status={item.status} />
          </div>
          <h1 className="mt-3 text-3xl font-bold">{item.title}</h1>
          {item.description ? (
            <p className="mt-3 whitespace-pre-line text-slate-600">{item.description}</p>
          ) : (
            <p className="mt-3 text-slate-400">No description provided.</p>
          )}

          <ul className="mt-5 space-y-2 text-sm text-slate-600">
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-brand-600" /> Location: {item.location}</li>
            <li className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-brand-600" /> Date {item.type === 'lost' ? 'lost' : 'found'}: {formatDate(item.eventDate)}
            </li>
            <li className="flex items-center gap-2"><User className="h-4 w-4 text-brand-600" /> Posted by: {item.authorName}</li>
          </ul>

          {item.status === 'resolved' && (
            <Alert type="success" className="mt-5">This item has been marked as resolved.</Alert>
          )}

          {isOwner ? (
            <div className="mt-6 rounded-2xl bg-brand-50 p-4 text-sm text-slate-600">
              <p>This is your post.</p>
              <div className="mt-3 flex gap-2">
                <Button to={`/posts/${item.id}/edit`} variant="secondary" size="sm"><Pencil className="h-3.5 w-3.5" /> Edit</Button>
                <Button to="/my-posts" variant="secondary" size="sm">Manage My Posts</Button>
              </div>
            </div>
          ) : (
            <div className="mt-6 rounded-2xl bg-brand-50 p-4">
              <Button onClick={() => setContactOpen(true)} className="w-full" variant="successSolid">
                <MessageCircle className="h-4 w-4" /> Contact Owner
              </Button>
              <p className="mt-3 text-center text-xs text-slate-500">
                {item.type === 'lost'
                  ? 'If you have found this item, please contact the owner.'
                  : 'If this item is yours, please contact the finder.'}
              </p>
            </div>
          )}

          <div className="mt-6 flex items-center gap-3 text-sm text-slate-500">
            <span>Share:</span>
            <button type="button" onClick={copyLink} aria-label="Copy link" className="rounded-full bg-brand-50 p-2 text-brand-600 hover:bg-brand-100">
              <Link2 className="h-4 w-4" />
            </button>
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook" className="rounded-full bg-brand-50 p-2 text-brand-600 hover:bg-brand-100">
              <Facebook className="h-4 w-4" />
            </a>
            <a href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Twitter" className="rounded-full bg-brand-50 p-2 text-brand-600 hover:bg-brand-100">
              <Twitter className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} item={item} />
    </div>
  );
}
