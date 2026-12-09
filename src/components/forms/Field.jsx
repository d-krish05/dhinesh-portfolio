import { AlertCircle } from 'lucide-react';

/**
 * Underlined editorial field: numbered label, large input, an accent bar that draws on focus,
 * and a reserved line for the error so nothing jumps. The label is always visible and linked to the control.
 */
export default function Field({ as = 'input', id, index, label, value, error, hint, inputRef, readOnly, ...rest }) {
  const Control = as;
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined;

  return (
    <div className="group">
      <label htmlFor={id} className="flex items-baseline gap-3 font-display text-sm font-bold uppercase tracking-[0.16em]">
        <span aria-hidden="true" className="tabular-nums text-accent">{index}</span>
        {label}
      </label>
      <div className="relative">
        <Control
          id={id}
          ref={inputRef}
          value={value}
          readOnly={readOnly}
          aria-required="true"
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          className={`mt-2 block w-full resize-none border-0 border-b-2 bg-transparent px-0 py-3 text-lg text-fg placeholder:text-muted/80 ${
            error ? 'border-danger' : 'border-line'
          }`}
          {...rest}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-focus-within:scale-x-100"
        />
      </div>
      <div className="flex min-h-[1.75rem] items-start justify-between gap-4 pt-1.5" aria-live="polite">
        {error ? (
          <p id={errorId} className="flex items-start gap-2 text-sm font-medium text-danger">
            <AlertCircle size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
            {error}
          </p>
        ) : (
          <span />
        )}
        {hint ? (
          <p id={hintId} className="shrink-0 text-xs tabular-nums text-muted">{hint}</p>
        ) : null}
      </div>
    </div>
  );
}
