export default function TextAreaField({ id, label, error, required = false, maxLength, value = '', className = '', ...props }) {
  const errorId = `${id}-error`;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>
      <textarea
        id={id}
        rows={4}
        value={value}
        maxLength={maxLength}
        className={`input resize-y ${error ? 'input-error' : ''}`}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />
      <div className="mt-1 flex justify-between text-xs">
        <span id={errorId} className="text-red-600">
          {error}
        </span>
        {maxLength && (
          <span className="text-slate-400">
            {value.length}/{maxLength}
          </span>
        )}
      </div>
    </div>
  );
}
