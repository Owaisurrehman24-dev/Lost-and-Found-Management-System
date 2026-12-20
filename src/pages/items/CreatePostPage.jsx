import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ItemForm from '../../components/items/ItemForm';
import useAuth from '../../hooks/useAuth';
import useToast from '../../hooks/useToast';
import { createItem } from '../../services/itemService';

// "Post an Item". Success is shown ONLY after createItem() really succeeds.
export default function CreatePostPage() {
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  async function handleSubmit({ values, imageFile }) {
    setServerError('');
    setSubmitting(true);
    try {
      const created = await createItem({
        userId: user.id,
        type: values.type,
        title: values.title,
        category: values.category,
        location: values.location,
        description: values.description,
        eventDate: values.eventDate,
        imageFile,
      });
      toast.success(`Your ${values.type} item was posted.`);
      navigate(`/items/${created.id}`);
    } catch (err) {
      setServerError(err.message); // no success message on failure
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-brand-600"
      >
        <ArrowLeft className="h-4 w-4" /> Back
      </button>
      <div className="card p-6 sm:p-8">
        <h1 className="text-2xl font-bold">Post an Item</h1>
        <p className="mb-6 mt-1 text-sm text-slate-500">Help others by posting a lost or found item.</p>
        <ItemForm
          submitLabel="Post Item"
          submitting={submitting}
          serverError={serverError}
          onSubmit={handleSubmit}
          onCancel={() => navigate(-1)}
        />
      </div>
    </div>
  );
}
