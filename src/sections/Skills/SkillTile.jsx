import { motion } from 'framer-motion';
import TechLogo from '../../components/common/TechLogo.jsx';
import { brandStyle } from '../../utils/techIcons.js';

export const tileVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.92 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.18 } },
};

/** One technology: a large logo on a soft brand-tinted disc, with its name. No boxes, no meters. */
export default function SkillTile({ skill }) {
  return (
    <motion.li variants={tileVariants} className="brand-scope group flex flex-col items-start gap-4" style={brandStyle(skill.icon)}>
      <span className="relative grid h-[4.75rem] w-[4.75rem] place-items-center sm:h-24 sm:w-24">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-[1.75rem] bg-[color-mix(in_srgb,var(--bc)_10%,transparent)] transition-all duration-500 ease-out group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[color-mix(in_srgb,var(--bc)_20%,transparent)]"
        />
        <TechLogo
          icon={skill.icon}
          iconUrl={skill.iconUrl}
          monogram={skill.monogram}
          name={skill.name}
          size={40}
          scoped={false}
          className="relative transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-110"
        />
      </span>
      <span className="font-display text-base font-medium leading-tight sm:text-lg">{skill.name}</span>
    </motion.li>
  );
}
