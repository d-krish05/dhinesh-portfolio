import { motion } from 'framer-motion';
import { ArrowDownRight, Download } from 'lucide-react';
import Section from '../../components/common/Section.jsx';
import Button from '../../components/common/Button.jsx';
import SocialLinks from '../../components/common/SocialLinks.jsx';
import profile from '../../data/profile.js';
import { hasValue, selectPublished } from '../../utils/content.js';
import { scrollToId } from '../../utils/scroll.js';
import KineticName from './KineticName.jsx';
import RoleRotator from './RoleRotator.jsx';
import HeroComposition from './HeroComposition.jsx';

const rise = (delay) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  const { name, greeting, displayName, intro, hero, resume } = profile;
  const roles = selectPublished(profile.roles);
  const resumeReady = resume.available && hasValue(resume.file);
  const target = hero.primaryCta.targetId;

  return (
    <Section id="home" labelledBy="hero-title" padded={false} className="overflow-hidden pb-20 pt-28 sm:pt-36 lg:pb-24">
      <h1 id="hero-title" aria-label={`Hello, I'm ${name}`} className="relative z-10">
        <motion.span
          aria-hidden="true"
          {...rise(0)}
          className="mb-3 flex items-center gap-3 font-display text-sm font-bold tracking-[0.22em] sm:text-base"
        >
          <span className="h-px w-10 bg-fg/40" />
          {greeting}
        </motion.span>
        <KineticName text={displayName} />
      </h1>

      <p className="sr-only">Roles: {roles.map((r) => r.label).join(', ')}.</p>

      <div className="mt-8 grid gap-10 md:mt-6 md:grid-cols-12 md:items-start lg:mt-0">
        <HeroComposition className="mx-auto w-full max-w-[19rem] sm:max-w-sm md:order-2 md:col-span-5 md:-mt-10 md:ml-auto md:max-w-none lg:-mt-28 lg:max-w-[30rem]" />

        <div className="relative z-10 md:order-1 md:col-span-7 md:pt-8 lg:pt-14">
          <motion.div {...rise(0.55)}>
            <RoleRotator roles={roles} />
          </motion.div>

          <motion.p {...rise(0.7)} className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted sm:text-xl">
            {intro}
          </motion.p>

          <motion.div {...rise(0.85)} className="mt-9 flex flex-wrap items-center gap-3">
            <Button
              href={`#${target}`}
              icon={ArrowDownRight}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(target);
              }}
            >
              {hero.primaryCta.label}
            </Button>
            {resumeReady ? (
              <Button href={resume.file} download={resume.downloadName} variant="secondary" icon={Download}>
                {hero.resumeCta.label}
              </Button>
            ) : null}
          </motion.div>

          <motion.div {...rise(1)} className="mt-8">
            <SocialLinks />
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
