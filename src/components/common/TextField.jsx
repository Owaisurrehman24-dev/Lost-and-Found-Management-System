// A labelled text input with optional left icon, right slot and error message.
// hideLabel keeps the label for screen readers but hides it visually (used on login/sign-up).
export default function TextField({
  id,
  label,
  icon: Icon,
  error,
  required = false,
  hideLabel = false,
  rightSlot = null,
  className = '',
  ...inputProps
}) {
  const errorId = `${id}-error`;
  return (
    <div className={className}>
      <label htmlFor={id} className={hideLabel ? 'sr-only' : 'mb-1.5 block text-sm font-medium text-slate-700'}>
        {label}
        {required && !hideLabel && <span className="text-red-500"> *</span>}
      </label>
      <div className="relative">
        {Icon && <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />}
        <input
          id={id}
          className={`input ${Icon ? 'pl-10' : ''} ${rightSlot ? 'pr-11' : ''} ${error ? 'input-error' : ''}`}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : undefined}
          {...inputProps}
        />
        {rightSlot && <div className="absolute right-2 top-1/2 -translate-y-1/2">{rightSlot}</div>}
      </div>
      {error && (
        <p id={errorId} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
