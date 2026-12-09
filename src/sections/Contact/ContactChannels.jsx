import { ArrowUpRight, Mail } from 'lucide-react';
import contact from '../../data/contact.js';
import socialLinks from '../../data/socialLinks.js';
import { hasValue, selectPublished } from '../../utils/content.js';
import { socialIcons } from '../../utils/socialIcons.js';

/** The real ways to reach Dhinesh: the configured email (if any) and every social link that has a URL. */
export function getChannels() {
  const channels = [];
  if (hasValue(contact.email)) {
    channels.push({ id: 'channel-email', label: 'Email', display: contact.email.trim(), href: `mailto:${contact.email.trim()}`, Icon: Mail, external: false });
  }
  selectPublished(socialLinks)
    .filter((s) => hasValue(s.url))
    .forEach((s) => {
      let display = s.url;
      try {
        const u = new URL(s.url);
        display = `${u.host}${u.pathname}`.replace(/\/$/, '');
      } catch {
        /* keep the raw URL */
      }
      channels.push({ id: s.id, label: s.label, display, href: s.url, Icon: socialIcons[s.icon] ?? ArrowUpRight, external: true });
    });
  return channels;
}

export default function ContactChannels({ channels }) {
  if (!channels.length) return null;
  return (
    <div className="mt-12">
      <p id="contact-channels-title" className="font-display text-sm font-bold tracking-[0.2em] text-accent">
        {contact.channelsTitle.toUpperCase()}
      </p>
      <ul aria-labelledby="contact-channels-title" className="mt-4 divide-y divide-line border-y border-line">
        {channels.map(({ id, label, display, href, Icon, external }) => (
          <li key={id}>
            <a
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group flex items-center gap-4 py-4 transition-colors duration-300 hover:text-accent"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line transition-colors duration-300 group-hover:border-accent">
                <Icon size={18} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted">{label}</span>
                <span className="block break-all font-display text-lg font-medium">{display}</span>
              </span>
              <ArrowUpRight
                size={20}
                aria-hidden="true"
                className="ml-auto shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              {external ? <span className="sr-only">(opens in a new tab)</span> : null}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
