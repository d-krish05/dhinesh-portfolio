// Abstract artwork for creative works. It is NOT a still, screenshot or finished logo.
// If a work sets `image` (a real file in public/creative/), that image is shown instead.

const INK = '#171725';
const PAPER = '#F7F7FB';
const LAV = '#D9C8FF';
const VIOLET = '#7955F5';
const CORAL = '#FF9A67';
const MINT = '#43D9CB';
const BLUE = '#478CFF';
const FONT = '"Outfit Variable", Outfit, system-ui, sans-serif';

const BARS = [30, 52, 38, 70, 46, 88, 60, 40, 76, 54, 96, 66, 44, 82, 50, 72, 36, 58, 42, 64, 34];

function TitleCard() {
  return (
    <svg viewBox="0 0 840 360" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false" className="absolute inset-0 h-full w-full">
      <rect width="840" height="360" fill={CORAL} />
      <g className="svg-anim anim-float-slow">
        <circle cx="690" cy="180" r="150" fill={VIOLET} />
        <circle cx="690" cy="180" r="106" fill={LAV} />
        <circle cx="690" cy="180" r="60" fill={INK} />
      </g>
      <g stroke={INK} strokeWidth="3">
        <path d="M0 262H840" opacity="0.4" />
        <path d="M0 284H840" opacity="0.28" />
        <path d="M0 306H840" opacity="0.16" />
      </g>
      <rect width="840" height="24" fill={INK} />
      <rect y="336" width="840" height="24" fill={INK} />
      <g stroke={INK} strokeWidth="3" fill="none">
        <path d="M40 76V52h24M800 76V52h-24M40 284v24h24M800 284v24h-24" />
      </g>
    </svg>
  );
}

function Wordmark({ lines }) {
  const [big = 'DHI', small = 'STUDIOS'] = lines ?? [];
  return (
    <svg viewBox="0 0 500 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" className="absolute inset-0 h-full w-full">
      <rect width="500" height="400" fill={LAV} />
      <g className="svg-anim anim-float">
        <circle cx="372" cy="118" r="70" fill={VIOLET} />
        <circle cx="372" cy="118" r="22" fill={LAV} />
      </g>
      <circle cx="62" cy="70" r="10" fill={CORAL} />
      <text x="30" y="268" fontSize="196" fontWeight="800" fill={INK} style={{ fontFamily: FONT, letterSpacing: '-10px' }}>{big}</text>
      <path d="M40 294H460" stroke={INK} strokeWidth="3" />
      <text x="40" y="350" fontSize="50" fontWeight="500" fill={INK} style={{ fontFamily: FONT, letterSpacing: '19px' }}>{small}</text>
    </svg>
  );
}

function Waveform() {
  return (
    <svg viewBox="0 0 480 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" className="absolute inset-0 h-full w-full">
      <rect width="480" height="400" fill={BLUE} />
      <g className="anim-spin" style={{ transformOrigin: '240px 160px' }}>
        <circle cx="240" cy="160" r="116" fill={INK} />
        <circle cx="240" cy="160" r="92" fill="none" stroke={PAPER} strokeOpacity="0.18" strokeWidth="2" />
        <circle cx="240" cy="160" r="68" fill="none" stroke={PAPER} strokeOpacity="0.18" strokeWidth="2" />
        <circle cx="240" cy="160" r="32" fill={MINT} />
        <circle cx="240" cy="160" r="7" fill={INK} />
        <circle cx="240" cy="62" r="6" fill={PAPER} />
      </g>
      {BARS.map((h, i) => (
        <rect
          key={i}
          x={40 + i * 21}
          y={376 - h}
          width="13"
          height={h}
          rx="6.5"
          fill={i % 5 === 0 ? MINT : PAPER}
          className="anim-eq"
          style={{ animationDelay: `${(i % 7) * 0.33}s`, animationDuration: `${2.2 + (i % 5) * 0.28}s` }}
        />
      ))}
    </svg>
  );
}

export default function CreativeArt({ art, image, title, className = 'aspect-[5/4]' }) {
  if (image) {
    return (
      <div className={`relative w-full overflow-hidden bg-line ${className}`}>
        <img src={image} alt={`${title}`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      </div>
    );
  }
  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      {art?.motif === 'wordmark' ? <Wordmark lines={art.lines} /> : art?.motif === 'waveform' ? <Waveform /> : <TitleCard />}
    </div>
  );
}
