import socialLinks from '../../data/socialLinks.js';
import { hasValue, selectPublished } from '../../utils/content.js';
import { socialIcons } from '../../utils/socialIcons.js';

/** Icon links rendered from src/data/socialLinks.js. Links without a URL are hidden. */
export default function SocialLinks({ className = '' }) {
  const items = selectPublished(socialLinks).filter((item) => hasValue(item.url));
  if (!items.length) return null;

  return (
    <ul className={`flex items-center gap-3 ${className}`} aria-label="Social links">
      {items.map((item) => {
        const Icon = socialIcons[item.icon];
        return (
          <li key={item.id}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.label} (opens in a new tab)`}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface/60 text-fg transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              {Icon ? <Icon aria-hidden="true" size={18} /> : item.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
