import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/**
 * Abstract typographic and geometric composition. It is an illustration, not a photograph,
 * and is hidden from assistive technology. Colours come from the brand palette.
 */
export default function HeroComposition({ className = '' }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 56]);

  return (
    <motion.div aria-hidden="true" style={{ y }} className={className}>
      <svg viewBox="0 0 480 440" fill="none" focusable="false" className="h-full w-full text-fg">
        {/* tall arch */}
        <path d="M40 440V250a100 100 0 0 1 200 0v190Z" className="fill-lavender dark:fill-[#3B2F70]" />
        {/* dot grid inside the arch */}
        {[0, 1, 2].flatMap((r) =>
          [0, 1, 2].map((c) => (
            <circle key={`${r}-${c}`} cx={92 + c * 48} cy={290 + r * 42} r="3.5" className="fill-violet" opacity="0.55" />
          ))
        )}
        {/* main disc */}
        <circle cx="300" cy="230" r="100" className="fill-violet" />
        <text
          x="300"
          y="254"
          textAnchor="middle"
          fontSize="66"
          fontWeight="800"
          fill="#D9C8FF"
          style={{ fontFamily: '"Outfit Variable", Outfit, system-ui, sans-serif', letterSpacing: '-0.04em' }}
        >
          {'</>'}
        </text>
        {/* orbit ring with a small satellite */}
        <g className="anim-spin" style={{ transformOrigin: '300px 230px' }}>
          <circle cx="300" cy="230" r="140" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="2 9" />
          <circle cx="440" cy="230" r="9" className="fill-mint" />
        </g>
        {/* coral half-disc and floating accents */}
        <path d="M250 440a50 50 0 0 1 100 0Z" className="fill-coral" />
        <circle cx="396" cy="352" r="10" className="svg-anim anim-float fill-coral" />
        <circle cx="414" cy="86" r="6" className="svg-anim anim-float-slow fill-digital" />
        {/* baseline */}
        <path d="M0 440H480" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2" />
      </svg>
    </motion.div>
  );
}
