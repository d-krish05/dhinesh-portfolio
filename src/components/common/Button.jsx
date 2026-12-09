const base =
  'inline-flex items-center justify-center gap-2 rounded-pill px-6 py-3 font-display text-[15px] font-medium ' +
  'transition-[transform,background-color,color,border-color] duration-300 ease-out active:scale-[0.97] ' +
  'disabled:pointer-events-none disabled:opacity-50';

const variants = {
  primary: 'bg-fg text-bg hover:bg-accent hover:text-onaccent',
  secondary: 'border border-fg/25 text-fg hover:border-accent hover:text-accent',
  ghost: 'text-fg hover:text-accent',
};

/**
 * Renders an <a> when `href` is given, otherwise a <button>.
 * External links (http...) open in a new tab safely.
 */
export default function Button({ href, variant = 'primary', icon: Icon, className = '', children, type = 'button', ...rest }) {
  const classes = `${base} ${variants[variant] ?? variants.primary} ${className}`;
  const content = (
    <>
      {children}
      {Icon ? <Icon aria-hidden="true" size={18} /> : null}
    </>
  );

  if (href) {
    const external = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }
  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}
