import Container from './Container.jsx';

const tones = {
  default: '',
  tint: 'tone-tint',
  ink: 'tone-ink',
};

/**
 * Page section wrapper. Provides the anchor id, an accessible name and a tone.
 * `tone`: 'default' | 'tint' | 'ink'.  `labelledBy` should be the id of the section's heading.
 */
export default function Section({ id, labelledBy, tone = 'default', className = '', containerClassName = '', padded = true, children }) {
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={labelledBy}
      className={`relative ${tones[tone] ?? ''} ${padded ? 'section-y' : ''} ${className}`}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
