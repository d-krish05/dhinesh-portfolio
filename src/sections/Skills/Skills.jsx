import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Section from '../../components/common/Section.jsx';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import Reveal from '../../components/animations/Reveal.jsx';
import skillsData from '../../data/skills.js';
import { selectPublished } from '../../utils/content.js';
import SkillTile from './SkillTile.jsx';

const pad = (n) => String(n).padStart(2, '0');

export default function Skills() {
  const reduce = useReducedMotion();
  const categories = useMemo(
    () =>
      selectPublished(skillsData.categories)
        .map((c) => ({ ...c, skills: selectPublished(c.skills) }))
        .filter((c) => c.skills.length > 0),
    []
  );
  const [activeId, setActiveId] = useState(categories[0]?.id);
  const tabRefs = useRef({});
  const railRef = useRef(null);
  const interacted = useRef(false);

  const activeIndex = Math.max(0, categories.findIndex((c) => c.id === activeId));
  const active = categories[activeIndex];

  // Keep the selected chip centred in the horizontal rail on small screens (without scrolling the page).
  useEffect(() => {
    const rail = railRef.current;
    const tab = tabRefs.current[activeId];
    if (!interacted.current || !rail || !tab || rail.scrollWidth <= rail.clientWidth) return;
    rail.scrollTo({ left: tab.offsetLeft - (rail.clientWidth - tab.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
  }, [activeId, reduce]);

  if (!active) return null;

  const select = (id, focus = false) => {
    interacted.current = true;
    setActiveId(id);
    if (focus) tabRefs.current[id]?.focus();
  };

  const onKeyDown = (e) => {
    const last = categories.length - 1;
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next = null;
    if (e.key in keys) next = (activeIndex + keys[e.key] + categories.length) % categories.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = last;
    if (next === null) return;
    e.preventDefault();
    select(categories[next].id, true);
  };

  return (
    <Section id="skills" labelledBy="skills-title">
      <Reveal>
        <SectionHeading id="skills-title" title={skillsData.title} intro={skillsData.intro} />
      </Reveal>

      <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-12">
        {/* Category index: a vertical contents list on desktop, a scrolling chip rail on small screens. */}
        <div className="min-w-0 lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <div
              ref={railRef}
              role="tablist"
              aria-label="Skill categories"
              aria-orientation="vertical"
              onKeyDown={onKeyDown}
              className="rail -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 lg:pb-0"
            >
              {categories.map((cat, i) => {
                const selected = cat.id === active.id;
                return (
                  <button
                    key={cat.id}
                    ref={(el) => (tabRefs.current[cat.id] = el)}
                    id={`skilltab-${cat.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="skills-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => select(cat.id)}
                    className={`relative flex shrink-0 items-baseline gap-3 whitespace-nowrap rounded-pill px-4 py-2.5 text-left font-display text-[0.95rem] font-medium transition-[color,transform] duration-300 lg:rounded-none lg:border-b lg:border-line lg:px-0 lg:py-4 lg:text-xl xl:text-2xl ${
                      selected ? 'text-bg lg:translate-x-4 lg:text-fg' : 'text-muted hover:text-fg'
                    }`}
                  >
                    {selected ? (
                      <motion.span
                        layoutId="skill-indicator"
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded-pill bg-fg lg:inset-y-0 lg:-left-4 lg:right-auto lg:w-[3px] lg:rounded-none lg:bg-accent"
                        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                      />
                    ) : null}
                    <span aria-hidden="true" className="hidden text-xs font-semibold tabular-nums lg:inline">
                      {pad(i + 1)}
                    </span>
                    <span>{cat.name}</span>
                    <span className="ml-auto hidden text-sm tabular-nums lg:inline" aria-label={`${cat.skills.length} technologies`}>
                      {cat.skills.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Stage */}
        <div
          id="skills-panel"
          role="tabpanel"
          aria-labelledby={`skilltab-${active.id}`}
          tabIndex={0}
          className="relative min-h-[26rem] min-w-0 lg:col-span-8 lg:min-h-[32rem]"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial="hidden"
              animate="show"
              exit="exit"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.055 } }, exit: { transition: { staggerChildren: 0.02 } } }}
            >
              <span
                aria-hidden="true"
                data-numeral={pad(activeIndex + 1)}
                className="ghost-numeral pointer-events-none absolute -bottom-6 right-0 select-none font-display text-[7rem] font-extrabold leading-none text-fg/[0.05] sm:text-[10rem]"
              />
              <div className="relative flex flex-wrap items-baseline gap-x-5 gap-y-1">
                <h3 className="font-display text-3xl font-extrabold leading-tight sm:text-5xl">{active.name}</h3>
                <p className="serif-italic text-xl text-muted sm:text-2xl">
                  {active.skills.length} {active.skills.length === 1 ? 'technology' : 'technologies'}
                </p>
              </div>
              <ul className="skill-grid relative mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 xl:grid-cols-4">
                {active.skills.map((skill) => (
                  <SkillTile key={skill.id} skill={skill} />
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
