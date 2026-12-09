import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Clock, X } from 'lucide-react';
import Button from '../../components/common/Button.jsx';
import StatusChip from '../../components/common/StatusChip.jsx';
import TechTag from '../../components/common/TechTag.jsx';
import { hasValue } from '../../utils/content.js';
import ProjectArt from './ProjectArt.jsx';

function Block({ title, children }) {
  return (
    <section className="mt-10">
      <h3 className="font-display text-xl font-bold">{title}</h3>
      {children}
    </section>
  );
}

function Section({ section }) {
  if (section.type === 'steps') {
    return (
      <Block title={section.title}>
        <ol className="mt-5">
          {section.items.map((item, i) => (
            <li key={item} className="relative flex gap-4 pb-5 last:pb-0">
              <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold tabular-nums text-onaccent">{i + 1}</span>
              {i < section.items.length - 1 ? <span aria-hidden="true" className="absolute left-4 top-8 h-full w-px -translate-x-1/2 bg-line" /> : null}
              <span className="pt-1 font-display text-lg font-medium">{item}</span>
            </li>
          ))}
        </ol>
      </Block>
    );
  }
  if (section.type === 'list') {
    return (
      <Block title={section.title}>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {section.items.map((item) => (
            <li key={item} className="flex items-center gap-3 rounded-2xl border border-line px-4 py-3 font-medium">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>
      </Block>
    );
  }
  if (section.type === 'facts') {
    return (
      <Block title={section.title}>
        <dl className="mt-5 grid gap-3 sm:grid-cols-2">
          {section.items.map((fact) => (
            <div key={fact.label} className="rounded-2xl border border-line p-4">
              <dt className="text-sm text-muted">{fact.label}</dt>
              <dd className="mt-1 font-display text-xl font-bold">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Block>
    );
  }
  if (section.type === 'scope') {
    const groups = [
      { key: 'implemented', label: 'Implemented', items: section.implemented, Icon: Check, style: 'border-line bg-mint/10', chip: 'bg-mint text-ink' },
      { key: 'proposed', label: 'Proposed', items: section.proposed, Icon: Clock, style: 'border-dashed border-line', chip: 'bg-coral text-ink' },
    ].filter((g) => g.items?.length);
    if (!groups.length) return null;
    return (
      <Block title={section.title}>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {groups.map(({ key, label, items, Icon, style, chip }) => (
            <div key={key} className={`rounded-2xl border p-5 ${style}`}>
              <p className="flex items-center gap-2 font-display font-bold">
                <span className={`grid h-6 w-6 place-items-center rounded-full ${chip}`}><Icon size={14} aria-hidden="true" /></span>
                {label}
              </p>
              <ul className="mt-3 space-y-2">
                {items.map((item) => (<li key={item}>{item}</li>))}
              </ul>
            </div>
          ))}
        </div>
      </Block>
    );
  }
  return null;
}

/** Content of the project modal. Everything shown comes from the project's entry in src/data/projects.js. */
export default function ProjectDetail({ project, number, status, position, total, prev, next, onNavigate, onClose }) {
  const scrollRef = useRef(null);
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [project.id]);

  const links = (project.links ?? []).filter((l) => hasValue(l.url));

  return (
    <>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close project details"
        className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full border border-line bg-bg/90 text-fg backdrop-blur transition-colors hover:border-accent hover:text-accent"
      >
        <X size={18} aria-hidden="true" />
      </button>

      <div ref={scrollRef} tabIndex={0} role="region" aria-labelledby="project-dialog-title" className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <motion.div key={project.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
          <ProjectArt art={project.art} image={project.image} title={project.title} className="aspect-[16/9] md:aspect-[16/7]" fit="meet" />
          <div className="px-6 pb-10 pt-8 sm:px-10">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="font-display text-sm font-bold tabular-nums text-accent">{number}</span>
              <span className="text-sm text-muted">{project.categoryLabel}</span>
              <StatusChip status={status} />
            </div>
            <h2 id="project-dialog-title" className="mt-4 font-display text-3xl font-extrabold leading-tight sm:text-5xl">
              {project.title}
            </h2>
            <div className="mt-5 max-w-[42rem] space-y-4 text-lg leading-relaxed text-muted">
              {project.description?.map((p) => (<p key={p}>{p}</p>))}
            </div>
            {project.statusNote ? (
              <p className="mt-6 max-w-[42rem] rounded-2xl border border-dashed border-line p-4 text-sm leading-relaxed text-muted">{project.statusNote}</p>
            ) : null}

            {project.sections?.map((s) => (<Section key={s.id} section={s} />))}

            {project.technologies?.length ? (
              <Block title="Technologies">
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((t) => (<TechTag key={t.name} tech={t} />))}
                </ul>
              </Block>
            ) : null}

            {links.length ? (
              <div className="mt-10 flex flex-wrap gap-3">
                {links.map((l) => (
                  <Button key={l.id} href={l.url} variant="secondary" icon={ArrowUpRight}>{l.label}</Button>
                ))}
              </div>
            ) : null}
          </div>
        </motion.div>
      </div>

      {total > 1 ? (
        <nav aria-label="Project navigation" className="flex items-center justify-between gap-3 border-t border-line px-4 py-3 sm:px-8">
          <button type="button" onClick={() => onNavigate(prev.id)} className="flex min-w-0 items-center gap-2 rounded-pill px-3 py-2 text-sm font-medium transition-colors hover:text-accent">
            <ArrowLeft size={16} aria-hidden="true" className="shrink-0" />
            <span className="sr-only">Previous project: </span>
            <span className="hidden max-w-[12rem] truncate sm:inline">{prev.title}</span>
            <span className="sm:hidden">Previous</span>
          </button>
          <span aria-hidden="true" className="text-sm tabular-nums text-muted">{position} / {total}</span>
          <button type="button" onClick={() => onNavigate(next.id)} className="flex min-w-0 items-center gap-2 rounded-pill px-3 py-2 text-sm font-medium transition-colors hover:text-accent">
            <span className="sr-only">Next project: </span>
            <span className="hidden max-w-[12rem] truncate sm:inline">{next.title}</span>
            <span className="sm:hidden">Next</span>
            <ArrowRight size={16} aria-hidden="true" className="shrink-0" />
          </button>
        </nav>
      ) : null}
    </>
  );
}
