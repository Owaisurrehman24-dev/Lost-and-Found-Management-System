import { useRef, useState } from 'react';
import { UploadCloud, X } from 'lucide-react';
import { ACCEPTED_IMAGE_TYPES, MAX_IMAGE_MB } from '../../utils/config';

// "Click to upload image" box with preview. Also supports drag and drop.
// It does not upload anything itself: it just hands the chosen file to the parent via onSelect.
export default function ImageUploader({ previewUrl, onSelect, onRemove, error }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  function handleFiles(files) {
    const file = files && files[0];
    if (file) onSelect(file);
    if (inputRef.current) inputRef.current.value = ''; // allow choosing the same file again
  }

  return (
    <div>
      <span className="mb-1.5 block text-sm font-medium text-slate-700">Photo (optional)</span>
      {previewUrl ? (
        <div className="relative overflow-hidden rounded-2xl border border-slate-200">
          <img src={previewUrl} alt="Selected item preview" className="h-56 w-full object-cover" />
          <button
            type="button"
            onClick={onRemove}
            className="absolute right-3 top-3 rounded-full bg-white p-1.5 text-red-600 shadow hover:bg-red-50"
            aria-label="Remove photo"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <label
          htmlFor="item-photo"
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            handleFiles(e.dataTransfer.files);
          }}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-10 text-center transition ${
            dragging ? 'border-brand-500 bg-brand-100' : 'border-brand-300 bg-brand-50 hover:bg-brand-100'
          }`}
        >
          <UploadCloud className="h-9 w-9 text-brand-600" />
          <span className="mt-2 text-sm font-medium text-slate-700">Click to upload image</span>
          <span className="text-xs text-slate-500">(PNG, JPG · up to {MAX_IMAGE_MB} MB)</span>
        </label>
      )}
      <input
        ref={inputRef}
        id="item-photo"
        type="file"
        accept={ACCEPTED_IMAGE_TYPES.join(',')}
        className="sr-only"
        onChange={(e) => handleFiles(e.target.files)}
      />
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
