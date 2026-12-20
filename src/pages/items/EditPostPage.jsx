import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ItemForm from '../../components/items/ItemForm';
import Alert from '../../components/common/Alert';
import Button from '../../components/common/Button';
import Spinner from '../../components/common/Spinner';
import useAuth from '../../hooks/useAuth';
import useToast from '../../hooks/useToast';
import { getItem, updateItem } from '../../services/itemService';

// Edit one of YOUR posts. (The database also refuses edits to other people's posts.)
export default function EditPostPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    let active = true;
    getItem(id)
      .then((found) => {
        if (active) setItem(found);
      })
      .catch((err) => {
        if (active) setLoadError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  async function handleSubmit({ values, imageFile, removeImage }) {
    setServerError('');
    setSubmitting(true);
    try {
      await updateItem(item.id, user.id, values, {
        imageFile,
        removeImage,
        previousImagePath: item.imagePath,
      });
      toast.success('Your post was updated.');
      navigate(`/items/${item.id}`);
    } catch (err) {
      setServerError(err.message);
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-20 text-brand-600">
        <Spinner className="h-8 w-8" />
      </div>
    );
  }

  if (loadError || !item || item.userId !== user.id) {
    return (
      <div className="mx-auto max-w-lg space-y-4 py-10 text-center">
        <Alert type="error">
          {loadError || (!item ? 'This post could not be found.' : 'You can only edit your own posts.')}
        </Alert>
        <Button to="/my-posts" variant="secondary">
          Back to My Posts
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link to="/my-posts" className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-brand-600">
        <ArrowLeft className="h-4 w-4" /> Back to My Posts
      </Link>
      <div className="card p-6 sm:p-8">
        <h1 className="text-2xl font-bold">Edit Post</h1>
        <p className="mb-6 mt-1 text-sm text-slate-500">Update the details of your post.</p>
        <ItemForm
          initialValues={{
            type: item.type,
            title: item.title,
            category: item.category,
            location: item.location,
            description: item.description,
            eventDate: item.eventDate,
            imageUrl: item.imageUrl,
          }}
          submitLabel="Save Changes"
          submitting={submitting}
          serverError={serverError}
          onSubmit={handleSubmit}
          onCancel={() => navigate('/my-posts')}
        />
      </div>
    </div>
  );
}
