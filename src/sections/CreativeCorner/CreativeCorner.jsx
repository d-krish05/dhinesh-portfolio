import { motion } from 'framer-motion';
import Section from '../../components/common/Section.jsx';
import Reveal from '../../components/animations/Reveal.jsx';
import TechLogo from '../../components/common/TechLogo.jsx';
import creative, { creativeStatuses } from '../../data/creativeProjects.js';
import { selectPublished } from '../../utils/content.js';
import { brandStyle } from '../../utils/techIcons.js';
import CreativeScene from './CreativeScene.jsx';

// Typographic voices for the interests, applied by position so any number of interests still looks composed.
const VOICES = [
  'font-display font-extrabold text-4xl sm:text-7xl',
  'serif-italic text-4xl text-accent sm:text-7xl',
  'font-display font-extrabold text-outline text-4xl sm:text-6xl',
  'font-display font-light text-4xl sm:text-7xl',
  'serif-italic text-3xl sm:text-6xl',
  'font-display font-bold text-3xl text-mint sm:text-5xl',
  'font-display font-extrabold text-outline text-3xl sm:text-6xl',
];
const defaultLayout = (i) => (i === 0 ? 'frame' : i % 2 ? 'left' : 'right');

export default function CreativeCorner() {
  const works = selectPublished(creative.works);
  const interests = selectPublished(creative.interests);
  const tools = selectPublished(creative.tools);

  return (
    <Section id="creative" labelledBy="creative-title" tone="ink">
      <Reveal>
        <h2 id="creative-title" className="font-display text-[clamp(2.75rem,9.5vw,8rem)] font-extrabold leading-[0.9] tracking-tight">
          {creative.title}
        </h2>
        <p className="serif-italic mt-6 max-w-[34ch] text-2xl leading-snug text-muted sm:text-3xl">{creative.intro}</p>
      </Reveal>

      <div className="mt-20 space-y-24 lg:mt-28 lg:space-y-40">
        {works.map((work, i) => (
          <CreativeScene key={work.id} work={work} index={i} status={creativeStatuses[work.status]} layout={work.layout ?? defaultLayout(i)} />
        ))}
      </div>

      {interests.length ? (
        <section aria-labelledby="creative-interests-title" className="mt-28 lg:mt-44">
          <h3 id="creative-interests-title" className="font-display text-sm font-bold tracking-[0.2em] text-accent">
            {creative.interestsTitle.toUpperCase()}
          </h3>
          <ul className="mt-8 flex flex-wrap items-baseline gap-x-8 gap-y-3 sm:gap-x-12 sm:gap-y-5">
            {interests.map((item, i) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.7, delay: (i % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className={`leading-[1.05] tracking-tight ${VOICES[i % VOICES.length]}`}
              >
                <span className="inline-block transition-transform duration-500 ease-out hover:-translate-y-1.5">{item.label}</span>
              </motion.li>
            ))}
          </ul>
        </section>
      ) : null}

      {tools.length ? (
        <section aria-labelledby="creative-tools-title" className="mt-24 flex flex-wrap items-center gap-x-12 gap-y-6 border-t border-line pt-8">
          <h3 id="creative-tools-title" className="font-display text-sm font-bold tracking-[0.2em] text-accent">
            {creative.toolsTitle.toUpperCase()}
          </h3>
          <ul className="flex flex-wrap gap-x-10 gap-y-4">
            {tools.map((tool) => (
              <li key={tool.id} className="brand-scope flex items-center gap-3 font-display text-xl font-medium" style={brandStyle(tool.icon)}>
                <TechLogo icon={tool.icon} iconUrl={tool.iconUrl} monogram={tool.monogram} name={tool.name} size={30} scoped={false} />
                {tool.name}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </Section>
  );
}
