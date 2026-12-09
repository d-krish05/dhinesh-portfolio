// Abstract cover artwork for a project. It is deliberately NOT a screenshot and implies no result.
// If a project sets `image` (a real screenshot in public/projects/), that image is shown instead.

const PALETTES = {
  violet: { bg: '#7955F5', p1: '#D9C8FF', p2: '#43D9CB', p3: '#FF9A67', line: '#F7F7FB', ink: '#171725' },
  blue: { bg: '#478CFF', p1: '#F7F7FB', p2: '#171725', p3: '#43D9CB', p4: '#FF9A67', line: '#F7F7FB', ink: '#171725' },
  coral: { bg: '#FF9A67', p1: '#171725', p2: '#F7F7FB', p3: '#7955F5', p4: '#43D9CB', line: '#171725', ink: '#171725' },
  mint: { bg: '#43D9CB', p1: '#171725', p2: '#F7F7FB', p3: '#7955F5', p4: '#FF9A67', line: '#171725', ink: '#171725' },
  lavender: { bg: '#D9C8FF', p1: '#7955F5', p2: '#171725', p3: '#F7F7FB', p4: '#FF9A67', line: '#171725', ink: '#171725' },
};

const SCHEDULE = [1, 0, 2, 0, 0, 3, 0, 4, 0, 1, 2, 0, 3, 0, 0, 2, 0, 1, 0, 2, 4, 0, 3, 0];

const CLUSTERS = [
  { cx: 104, cy: 108, key: 'p1', dots: [[-28, -10], [-8, -32], [14, -14], [-18, 14], [10, 20], [30, 4], [-2, -2]] },
  { cx: 254, cy: 88, key: 'p3', dots: [[-24, 8], [-6, -26], [16, -12], [26, 12], [2, 22], [-20, -14]] },
  { cx: 214, cy: 186, key: 'p2', dots: [[-26, -6], [-4, -24], [18, -8], [-14, 16], [12, 18], [30, 6]] },
  { cx: 338, cy: 168, key: 'p4', dots: [[-16, -12], [8, -18], [18, 8], [-8, 14]] },
];

function Motif({ motif, c }) {
  const pulse = 'svg-anim origin-center transition-transform duration-700 ease-out group-hover:scale-[1.05]';
  switch (motif) {
    case 'detect':
      return (
        <>
          <g className={pulse}>
            <circle cx="118" cy="132" r="46" fill={c.p3} />
            <ellipse cx="252" cy="112" rx="38" ry="54" fill={c.p2} />
            <circle cx="322" cy="176" r="32" fill={c.p1} />
          </g>
          <g stroke={c.line} strokeWidth="2" strokeDasharray="7 6" fill="none">
            <rect x="62" y="76" width="112" height="112" rx="6" />
            <rect x="204" y="48" width="96" height="128" rx="6" />
            <rect x="282" y="130" width="80" height="92" rx="6" />
          </g>
          <rect x="62" y="58" width="46" height="18" rx="4" fill={c.line} />
          <rect x="204" y="30" width="38" height="18" rx="4" fill={c.line} />
          <rect x="282" y="112" width="30" height="18" rx="4" fill={c.line} />
        </>
      );
    case 'wallet':
      return (
        <g className={pulse}>
          <g transform="rotate(-8 200 130)"><rect x="80" y="60" width="210" height="130" rx="18" fill={c.p2} /></g>
          <g transform="rotate(5 220 140)">
            <rect x="110" y="84" width="210" height="130" rx="18" fill={c.p1} />
            <rect x="136" y="114" width="36" height="28" rx="6" fill={c.p3} />
            <rect x="136" y="170" width="96" height="9" rx="4.5" fill={c.p2} opacity="0.85" />
            <rect x="136" y="188" width="60" height="9" rx="4.5" fill={c.p2} opacity="0.5" />
          </g>
          <circle cx="338" cy="70" r="26" fill={c.p4} />
          <circle cx="338" cy="70" r="14" fill="none" stroke={c.p1} strokeWidth="3" />
        </g>
      );
    case 'classify':
      return (
        <g className={pulse}>
          {CLUSTERS.map((cl) => (
            <g key={cl.key}>
              <circle cx={cl.cx} cy={cl.cy} r="50" fill="none" stroke={c[cl.key]} strokeWidth="2" strokeDasharray="4 6" opacity="0.8" />
              {cl.dots.map(([dx, dy], i) => (
                <circle key={i} cx={cl.cx + dx} cy={cl.cy + dy} r={i % 3 === 0 ? 7 : 5} fill={c[cl.key]} />
              ))}
            </g>
          ))}
        </g>
      );
    case 'schedule':
      return (
        <g className={pulse}>
          {SCHEDULE.map((v, i) => {
            const fills = [null, c.p1, c.p3, c.p4, c.p2];
            return (
              <rect key={i} x={48 + (i % 6) * 52} y={40 + Math.floor(i / 6) * 44} width="44" height="36" rx="8"
                fill={v ? fills[v] : c.p2} opacity={v ? 1 : 0.35} />
            );
          })}
        </g>
      );
    case 'ledger':
      return (
        <g className={pulse}>
          <rect x="56" y="30" width="288" height="190" rx="16" fill={c.p3} />
          <path d="M56 46a16 16 0 0 1 16-16h256a16 16 0 0 1 16 16v14H56Z" fill={c.p2} />
          <circle cx="76" cy="45" r="4" fill={c.p4} />
          <circle cx="92" cy="45" r="4" fill={c.p1} />
          <circle cx="108" cy="45" r="4" fill={c.p3} />
          {[60, 94, 48, 120, 76].map((h, i) => (
            <rect key={i} x={84 + i * 52} y={198 - h} width="32" height={h} rx="6" fill={i === 3 ? c.p4 : c.p1} />
          ))}
          <path d="M72 200H328" stroke={c.p2} strokeOpacity="0.3" strokeWidth="2" />
        </g>
      );
    default:
      return <circle cx="200" cy="125" r="60" fill={c.line} opacity="0.6" />;
  }
}

export default function ProjectArt({ art, image, title, className = 'aspect-[16/10]', fit = 'slice' }) {
  if (image) {
    return (
      <div className={`relative w-full overflow-hidden bg-line ${className}`}>
        <img src={image} alt={`${title} screenshot`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      </div>
    );
  }
  const colours = PALETTES[art?.accent] ?? PALETTES.violet;
  return (
    <div className={`relative w-full overflow-hidden ${className}`} style={{ backgroundColor: colours.bg }}>
      <svg viewBox="0 0 400 250" preserveAspectRatio={`xMidYMid ${fit}`} aria-hidden="true" focusable="false" className="absolute inset-0 h-full w-full">
        <Motif motif={art?.motif} c={colours} />
      </svg>
    </div>
  );
}
