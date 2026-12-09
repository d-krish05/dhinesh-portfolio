import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';

const INTERVAL_MS = 2600;

/**
 * Cycles through professional roles. Accessibility:
 *  - screen readers get the full list from a static sr-only line in Hero (the animated text is aria-hidden)
 *  - users who prefer reduced motion get a static list and no cycling
 *  - everyone else can pause the cycling with a button
 */
export default function RoleRotator({ roles }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused || roles.length < 2) return undefined;
    const timer = setInterval(() => setIndex((i) => (i + 1) % roles.length), INTERVAL_MS);
    return () => clearInterval(timer);
  }, [reduce, paused, roles.length]);

  if (reduce) {
    return (
      <p aria-hidden="true" className="serif-italic max-w-[28ch] text-[1.7rem] leading-tight sm:text-4xl">
        {roles.map((r) => r.label).join(', ')}
      </p>
    );
  }

  const longest = roles.reduce((a, b) => (b.label.length > a.length ? b.label : a), '');

  return (
    <div className="flex items-center gap-3">
      {/* A hidden copy of the longest role reserves the width, so nothing shifts as roles change. */}
      <div aria-hidden="true" className="serif-italic grid overflow-hidden text-[1.7rem] leading-[1.25] sm:text-4xl md:text-[2rem] lg:text-5xl">
        <span className="invisible col-start-1 row-start-1 whitespace-nowrap">{longest}</span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={roles[index].id}
            className="col-start-1 row-start-1 whitespace-nowrap"
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {roles[index].label}
          </motion.span>
        </AnimatePresence>
      </div>
      {roles.length > 1 ? (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? 'Resume role animation' : 'Pause role animation'}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
        >
          {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
        </button>
      ) : null}
    </div>
  );
}
