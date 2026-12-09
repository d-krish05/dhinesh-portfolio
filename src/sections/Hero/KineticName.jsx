import { motion } from 'framer-motion';

/**
 * The dominant name. Each letter rises out of its own mask.
 * Purely visual: the parent <h1> carries the accessible name.
 */
export default function KineticName({ text }) {
  return (
    <span
      aria-hidden="true"
      className="flex font-display font-extrabold leading-[0.82] tracking-[-0.04em] text-[clamp(3.25rem,18.5vw,16rem)]"
    >
      {[...text].map((char, i) => (
        <span key={`${char}-${i}`} className="-mx-[0.06em] -my-[0.08em] inline-block overflow-hidden px-[0.06em] py-[0.08em]">
          <motion.span
            className="inline-block"
            initial={{ y: '108%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.95, delay: 0.1 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
          >
            {char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
