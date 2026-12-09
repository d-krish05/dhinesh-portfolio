/** Category filter buttons. Each is a toggle (aria-pressed); the count line below is a polite live region. */
export default function ProjectFilters({ filters, active, onChange, shown, total }) {
  return (
    <div className="flex flex-col gap-3 lg:items-end">
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const on = f.id === active;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(f.id)}
              className={`rounded-pill border px-4 py-2 font-display text-sm font-medium transition-colors duration-300 ${
                on ? 'border-fg bg-fg text-bg' : 'border-line text-muted hover:border-accent hover:text-fg'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>
      <p role="status" aria-live="polite" className="text-sm text-muted">
        Showing {shown} of {total} {total === 1 ? 'project' : 'projects'}
      </p>
    </div>
  );
}
