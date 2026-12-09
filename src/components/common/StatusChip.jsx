const dots = { coral: 'bg-coral', blue: 'bg-digital', violet: 'bg-violet', mint: 'bg-mint' };

/** Status label. The text always carries the meaning; the dot colour is only a hint. Renders nothing without a status. */
export default function StatusChip({ status, className = '' }) {
  if (!status) return null;
  return (
    <span className={`inline-flex items-center gap-2 rounded-pill border border-line px-3 py-1 text-xs font-medium ${className}`}>
      <span aria-hidden="true" className={`h-2 w-2 rounded-full ${dots[status.tone] ?? 'bg-accent'}`} />
      {status.label}
    </span>
  );
}
