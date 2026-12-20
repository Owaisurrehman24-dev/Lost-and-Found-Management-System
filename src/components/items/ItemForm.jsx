import { useEffect, useState } from 'react';
import { MapPin } from 'lucide-react';
import TextField from '../common/TextField';
import SelectField from '../common/SelectField';
import TextAreaField from '../common/TextAreaField';
import Button from '../common/Button';
import Alert from '../common/Alert';
import ImageUploader from './ImageUploader';
import { CATEGORIES, ITEM_LIMITS } from '../../utils/config';
import { validatePostForm, validateImageFile } from '../../utils/validators';
import { todayISO } from '../../utils/format';

const EMPTY_VALUES = {
  type: 'lost',
  title: '',
  category: '',
  location: '',
  description: '',
  eventDate: '',
  imageUrl: '',
};

// The form used by both "Create Post" and "Edit Post".
// It validates the fields and then calls onSubmit({ values, imageFile, removeImage }).
// The parent page decides what "saving" means and shows success only if it really worked.
export default function ItemForm({ initialValues, submitLabel, submitting, serverError, onSubmit, onCancel }) {
  const [values, setValues] = useState({ ...EMPTY_VALUES, eventDate: todayISO(), ...initialValues });
  const [errors, setErrors] = useState({});
  const [imageFile, setImageFile] = useState(null);
  const [localPreview, setLocalPreview] = useState('');
  const [removeExisting, setRemoveExisting] = useState(false);

  // Free the temporary preview URL when it changes or the form closes.
  useEffect(() => {
    return () => {
      if (localPreview) URL.revokeObjectURL(localPreview);
    };
  }, [localPreview]);

  const existingImage = values.imageUrl && !removeExisting ? values.imageUrl : '';
  const previewUrl = localPreview || existingImage;

  function setField(name, value) {
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: '' }));
  }

  function handleSelectImage(file) {
    const problem = validateImageFile(file);
    if (problem) {
      setErrors((current) => ({ ...current, image: problem }));
      return;
    }
    setImageFile(file);
    setLocalPreview(URL.createObjectURL(file));
    setErrors((current) => ({ ...current, image: '' }));
  }

  function handleRemoveImage() {
    if (localPreview) {
      setImageFile(null);
      setLocalPreview('');
    } else {
      setRemoveExisting(true);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validatePostForm(values);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      const firstField = ['title', 'category', 'location', 'eventDate', 'description'].find((f) => found[f]);
      if (firstField) document.getElementById(`post-${firstField}`)?.focus();
      return;
    }
    onSubmit({ values, imageFile, removeImage: removeExisting && !imageFile });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div role="group" aria-label="Post type" className="flex gap-3">
        {[
          { value: 'lost', label: 'Lost Item' },
          { value: 'found', label: 'Found Item' },
        ].map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={values.type === option.value}
            onClick={() => setField('type', option.value)}
            className={`flex-1 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
              values.type === option.value
                ? 'bg-brand-600 text-white shadow-card'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-brand-50'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <ImageUploader previewUrl={previewUrl} onSelect={handleSelectImage} onRemove={handleRemoveImage} error={errors.image} />

      <TextField
        id="post-title"
        label="Item Title"
        required
        placeholder="e.g. Blue Backpack"
        maxLength={ITEM_LIMITS.titleMax}
        value={values.title}
        onChange={(e) => setField('title', e.target.value)}
        error={errors.title}
      />

      <SelectField
        id="post-category"
        label="Category"
        required
        placeholder="Select Category"
        options={CATEGORIES}
        value={values.category}
        onChange={(e) => setField('category', e.target.value)}
        error={errors.category}
      />

      <TextField
        id="post-location"
        label="Location"
        required
        icon={MapPin}
        placeholder="Enter location (e.g. Library, Main Gate)"
        maxLength={ITEM_LIMITS.locationMax}
        value={values.location}
        onChange={(e) => setField('location', e.target.value)}
        error={errors.location}
      />

      <TextField
        id="post-eventDate"
        label={values.type === 'lost' ? 'Date lost' : 'Date found'}
        required
        type="date"
        max={todayISO()}
        value={values.eventDate}
        onChange={(e) => setField('eventDate', e.target.value)}
        error={errors.eventDate}
      />

      <TextAreaField
        id="post-description"
        label="Description"
        placeholder="Add more details (colour, brand, marks, where exactly...)"
        maxLength={ITEM_LIMITS.descriptionMax}
        value={values.description}
        onChange={(e) => setField('description', e.target.value)}
        error={errors.description}
      />

      <Alert type="error">{serverError}</Alert>

      <div className="flex gap-3">
        <Button variant="secondary" onClick={onCancel} disabled={submitting} className="flex-1">
          Cancel
        </Button>
        <Button type="submit" loading={submitting} className="flex-1">
          {submitLabel} →
        </Button>
      </div>
    </form>
  );
}
