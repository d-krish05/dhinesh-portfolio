import { ArrowUpRight } from 'lucide-react';
import { hasValue } from '../../utils/content.js';

/** Typographic rows, not cards. Only verified, published certifications reach this component. */
export default function CertificationList({ items }) {
  return (
    <ul>
      {items.map((c) => (
        <li key={c.id} className="grid gap-2 border-b border-line py-6 first:pt-0 md:grid-cols-12 md:items-baseline md:gap-6">
          <p className="text-sm font-medium tabular-nums text-muted md:col-span-2">{c.issueDate}</p>
          <div className="md:col-span-7">
            <h4 className="font-display text-xl font-bold leading-snug sm:text-2xl">{c.name}</h4>
            <p className="mt-1 text-muted">
              {c.issuer}
              {hasValue(c.credentialId) ? <span className="ml-3 text-sm">ID {c.credentialId}</span> : null}
            </p>
          </div>
          <div className="md:col-span-3 md:text-right">
            {hasValue(c.credentialUrl) ? (
              <a
                href={c.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-display text-sm font-medium text-accent underline-offset-4 hover:underline"
              >
                Verify credential <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
