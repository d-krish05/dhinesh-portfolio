import { brandStyle, techIcons } from '../../utils/techIcons.js';

const initials = (name = '') =>
  name.split(/[\s.&/+-]+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');

/**
 * Logo for a technology: a real brand logo (icon key), a custom image (iconUrl) or a monogram tile.
 * `scoped` = false lets a parent supply the `.brand-scope` variables (used by skill tiles).
 */
export default function TechLogo({ icon, iconUrl, monogram, name, size = 24, scoped = true, className = '' }) {
  const entry = icon ? techIcons[icon] : null;

  if (entry) {
    const { Icon } = entry;
    return (
      <span
        aria-hidden="true"
        className={`${scoped ? 'brand-scope' : ''} tech-logo inline-flex shrink-0 ${className}`}
        style={scoped ? brandStyle(icon) : undefined}
      >
        <Icon size={size} />
      </span>
    );
  }

  if (iconUrl) {
    return <img src={iconUrl} alt="" aria-hidden="true" width={size} height={size} loading="lazy" className={`shrink-0 ${className}`} />;
  }

  return (
    <span
      aria-hidden="true"
      className={`inline-grid shrink-0 place-items-center rounded-[0.4em] bg-accent/10 font-display font-bold leading-none text-accent ${className}`}
      style={{ width: size, height: size, fontSize: Math.max(9, size * 0.42) }}
    >
      {monogram || initials(name)}
    </span>
  );
}
