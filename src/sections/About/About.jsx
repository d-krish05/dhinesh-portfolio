import { ArrowUpRight } from 'lucide-react';
import Section from '../../components/common/Section.jsx';
import Button from '../../components/common/Button.jsx';
import Reveal from '../../components/animations/Reveal.jsx';
import profile from '../../data/profile.js';
import { scrollToId } from '../../utils/scroll.js';

export default function About() {
  const { headline, paragraphs, cta } = profile.about;

  return (
    <Section id="about" labelledBy="about-title" tone="tint">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[26rem] overflow-hidden rounded-[2rem] border border-line bg-white shadow-[0_24px_70px_rgba(23,23,37,0.12)] lg:max-w-none">
            <div aria-hidden="true" className="absolute -right-10 -top-10 z-10 h-32 w-32 rounded-full bg-accent/20 blur-2xl" />
            <img
              src="/images/dhinesh-profile.webp"
              alt="Dhinesh wearing a navy blazer and white shirt"
              className="relative z-0 h-full w-full object-cover object-top"
              width="1082"
              height="1453"
              loading="lazy"
              decoding="async"
            />
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="mb-5 flex items-center gap-3 font-display text-sm font-bold tracking-[0.22em] text-accent">
              <span className="h-px w-10 bg-accent/60" />
              PROFILE
            </p>
            <h2 id="about-title" className="font-display text-[1.9rem] font-bold leading-[1.12] sm:text-5xl">
              {headline}
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="mt-8 max-w-[38rem] space-y-5 text-lg leading-relaxed text-muted">
            {paragraphs.map((text) => (
              <p key={text.slice(0, 24)}>{text}</p>
            ))}
          </Reveal>

          <Reveal delay={0.22} className="mt-10">
            <Button
              href={`#${cta.targetId}`}
              icon={ArrowUpRight}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(cta.targetId);
              }}
            >
              {cta.label}
            </Button>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
