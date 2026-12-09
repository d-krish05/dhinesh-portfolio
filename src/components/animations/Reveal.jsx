import { motion } from 'framer-motion';

/** Fades and lifts its children into view once. Honours reduced motion through MotionConfig in App. */
export default function Reveal({ as = 'div', delay = 0, y = 24, className = '', children }) {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
