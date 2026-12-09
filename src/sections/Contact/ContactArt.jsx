/** Quiet decorative detail echoing the hero: an arch, a disc and a slowly orbiting satellite. Hidden from assistive tech. */
export default function ContactArt({ className = '' }) {
  return (
    <svg viewBox="0 0 320 220" fill="none" aria-hidden="true" focusable="false" className={`text-fg ${className}`}>
      <path d="M30 210V120a60 60 0 0 1 120 0v90Z" stroke="rgb(var(--c-accent))" strokeWidth="2" strokeDasharray="3 7" />
      <circle cx="205" cy="120" r="52" className="fill-violet" />
      <g className="anim-spin" style={{ transformOrigin: '205px 120px' }}>
        <circle cx="205" cy="120" r="84" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" strokeDasharray="2 9" />
        <circle cx="289" cy="120" r="7" className="fill-mint" />
      </g>
      <path d="M150 210a28 28 0 0 1 56 0Z" className="fill-coral" />
      <path d="M0 210H320" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2" />
    </svg>
  );
}
