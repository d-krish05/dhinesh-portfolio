import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const INK = '#171725';
const CORAL = '#FF9A67';

/**
 * Stylised vector developer behind a laptop. Shown whenever no Spline scene is configured,
 * while a scene is loading, or if it fails. It is an illustration, not a photograph.
 * Idle motion: breathing and blinking (CSS keyframes) and a gentle head/eye follow of the pointer.
 */
export default function FallbackAvatar({ alt }) {
  const svgRef = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || reduce || !window.matchMedia('(hover: hover)').matches) return undefined;
    let frame = 0;
    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = svg.getBoundingClientRect();
        const nx = ((e.clientX - (r.left + r.width / 2)) / window.innerWidth) * 2;
        const ny = ((e.clientY - (r.top + r.height * 0.4)) / window.innerHeight) * 2;
        svg.style.setProperty('--lx', Math.max(-1, Math.min(1, nx)).toFixed(3));
        svg.style.setProperty('--ly', Math.max(-1, Math.min(1, ny)).toFixed(3));
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
    };
  }, [reduce]);

  return (
    <svg ref={svgRef} viewBox="0 0 400 480" fill="none" role="img" aria-label={alt} className="h-full w-full text-fg">
      <ellipse cx="200" cy="468" rx="152" ry="9" fill="currentColor" opacity="0.08" />
      {/* backdrop arch */}
      <path d="M50 468V210a150 150 0 0 1 300 0v258Z" className="fill-lavender dark:fill-[#3B2F70]" />
      <circle cx="288" cy="132" r="28" fill={CORAL} className="svg-anim anim-float-slow" />
      <circle cx="108" cy="176" r="7" className="svg-anim anim-float fill-mint" />
      <circle cx="326" cy="232" r="5" className="svg-anim anim-float fill-digital" />

      {/* figure: breathes as one piece */}
      <g className="svg-anim anim-breathe">
        <path d="M105 380c0-86 40-116 95-116s95 30 95 116v26H105Z" className="fill-violet" />
        <rect x="184" y="240" width="32" height="36" rx="12" fill={CORAL} />
        {/* head follows the pointer slightly */}
        <g style={{ transform: 'rotate(calc(var(--lx, 0) * 5deg))', transformOrigin: '200px 268px', transition: 'transform 0.35s ease-out' }}>
          <circle cx="200" cy="200" r="58" fill={CORAL} />
          <path d="M142 196a58 58 0 0 1 116 0c-14-22-44-32-58-32s-44 10-58 32Z" fill={INK} />
          <path d="M136 204a64 64 0 0 1 128 0" className="stroke-mint" strokeWidth="8" strokeLinecap="round" />
          <rect x="125" y="196" width="15" height="34" rx="7.5" className="fill-mint" />
          <rect x="260" y="196" width="15" height="34" rx="7.5" className="fill-mint" />
          <g style={{ transform: 'translate(calc(var(--lx, 0) * 3px), calc(var(--ly, 0) * 2px))', transition: 'transform 0.35s ease-out' }}>
            <g className="svg-anim anim-blink">
              <ellipse cx="180" cy="216" rx="4.5" ry="6" fill={INK} />
              <ellipse cx="220" cy="216" rx="4.5" ry="6" fill={INK} />
            </g>
          </g>
        </g>
      </g>

      {/* laptop, seen from behind */}
      <rect x="84" y="322" width="232" height="140" rx="16" fill="#262638" stroke="#7955F5" strokeOpacity="0.4" strokeWidth="1.5" />
      <circle cx="200" cy="392" r="9" className="fill-mint" />
      <rect x="60" y="460" width="280" height="12" rx="6" fill="#3B3B55" />
    </svg>
  );
}
