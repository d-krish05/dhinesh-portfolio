import { ArrowUpRight } from 'lucide-react';
import { hasValue } from '../../utils/content.js';

const pad = (n) => String(n).padStart(2, '0');

/** Staggered editorial list with oversized numerals. Only verified, published achievements reach this component. */
export default function AchievementList({ items }) {
  return (
    <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
      {items.map((a, i) => (
        <li key={a.id} className={`relative border-t border-line pt-6 ${i % 2 ? 'sm:mt-10' : ''}`}>
          <span aria-hidden="true" className="text-outline absolute right-0 top-3 select-none font-display text-6xl font-extrabold leading-none [--stroke:rgb(var(--c-muted)/0.3)]">
            {pad(i + 1)}
          </span>
          <h4 className="relative max-w-[22ch] font-display text-2xl font-bold leading-snug">{a.title}</h4>
          {hasValue(a.organization) || hasValue(a.date) ? (
            <p className="mt-2 text-sm font-medium text-muted">{[a.organization, a.date].filter(hasValue).join(' · ')}</p>
          ) : null}
          {hasValue(a.description) ? <p className="mt-3 max-w-[40ch] leading-relaxed text-muted">{a.description}</p> : null}
          {hasValue(a.url) ? (
            <a href={a.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 font-display text-sm font-medium text-accent underline-offset-4 hover:underline">
              View details <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
