/** Quiet, honest placeholder for a block that has no verified content yet. Nothing here pretends to be an entry. */
export default function EmptyNote({ title, message }) {
  return (
    <div data-empty="true" className="grid gap-5 border-t border-line py-9 lg:grid-cols-12 lg:gap-8">
      <h3 className="font-display text-2xl font-bold lg:col-span-4">{title}</h3>
      <div className="flex items-start gap-5 lg:col-span-8">
        <svg viewBox="0 0 36 44" width="36" height="44" fill="none" aria-hidden="true" focusable="false" className="mt-1 shrink-0 text-accent">
          <path d="M3 43V18a15 15 0 0 1 30 0v25Z" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 4" />
          <circle cx="18" cy="26" r="2.5" fill="currentColor" opacity="0.5" />
        </svg>
        <p className="max-w-[42ch] text-lg leading-relaxed text-muted">{message}</p>
      </div>
    </div>
  );
}
