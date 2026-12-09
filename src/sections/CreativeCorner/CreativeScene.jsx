import { ArrowUpRight } from 'lucide-react';
import Button from '../../components/common/Button.jsx';
import Reveal from '../../components/animations/Reveal.jsx';
import StatusChip from '../../components/common/StatusChip.jsx';
import { hasValue } from '../../utils/content.js';
import CreativeArt from './CreativeArt.jsx';

const pad = (n) => String(n).padStart(2, '0');

function Meta({ index, work, status }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <span className="font-display text-sm font-bold tabular-nums text-accent">{pad(index + 1)}</span>
      <span className="text-sm font-medium text-muted">{work.typeLabel}</span>
      <StatusChip status={status} />
    </div>
  );
}

function Facts({ facts }) {
  if (!facts?.length) return null;
  return (
    <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
      {facts.map((f) => (
        <div key={f.label} className="contents">
          <dt className="text-muted">{f.label}</dt>
          <dd className="font-display font-medium">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Links({ links }) {
  const real = (links ?? []).filter((l) => hasValue(l.url));
  if (!real.length) return null;
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {real.map((l) => (
        <Button key={l.id} href={l.url} variant="secondary" icon={ArrowUpRight}>{l.label}</Button>
      ))}
    </div>
  );
}

/** One work, laid out as a cinematic frame, or as a split composition with the art left or right. */
export default function CreativeScene({ work, index, status, layout }) {
  const titleId = `creative-${work.id}-title`;

  if (layout === 'frame') {
    return (
      <article aria-labelledby={titleId}>
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.75rem]">
            <CreativeArt art={work.art} image={work.image} title={work.title} className="aspect-[16/11] sm:aspect-[21/9]" />
            <h3
              id={titleId}
              className="absolute bottom-[15%] left-[5%] font-display text-[clamp(2.6rem,12vw,10.5rem)] font-extrabold leading-[0.9] tracking-tight text-[#171725]"
            >
              {work.title}
            </h3>
          </div>
        </Reveal>
        <div className="mt-8 grid gap-8 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <Meta index={index} work={work} status={status} />
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-7">
            <p className="serif-italic max-w-[28ch] text-3xl leading-snug sm:text-4xl">{work.summary}</p>
            <Facts facts={work.facts} />
            <Links links={work.links} />
          </Reveal>
        </div>
      </article>
    );
  }

  const artFirst = layout !== 'left';
  return (
    <article aria-labelledby={titleId} className="grid items-center gap-10 md:grid-cols-12 md:gap-8">
      <Reveal
        className={`${layout === 'left' ? 'md:order-2 md:col-span-7 md:-mt-6' : 'md:order-1 md:col-span-6 md:mt-8'} ${artFirst ? '' : ''}`}
      >
        <div className={`overflow-hidden ${layout === 'left' ? 'rounded-[2rem] md:rotate-1' : 'rounded-[2rem] md:-rotate-1'}`}>
          <CreativeArt art={work.art} image={work.image} title={work.title} className="aspect-[5/4]" />
        </div>
      </Reveal>
      <Reveal delay={0.1} className={layout === 'left' ? 'md:order-1 md:col-span-5' : 'md:order-2 md:col-span-5 md:col-start-8'}>
        <Meta index={index} work={work} status={status} />
        <h3 id={titleId} className="mt-5 font-display text-4xl font-extrabold leading-[1] tracking-tight sm:text-6xl">{work.title}</h3>
        <p className="mt-5 max-w-[34ch] text-xl leading-relaxed text-muted">{work.summary}</p>
        <Facts facts={work.facts} />
        <Links links={work.links} />
      </Reveal>
    </article>
  );
}
