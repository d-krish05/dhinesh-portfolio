import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import TechTag from '../../components/common/TechTag.jsx';
import { subjectIcons } from '../../utils/subjectIcons.js';

const pad = (n) => String(n).padStart(2, '0');

function ListRows({ id, title, items }) {
  return (
    <div className="mt-10">
      <p id={id} className="font-display text-sm font-bold tracking-[0.2em] text-accent">{title.toUpperCase()}</p>
      <ul aria-labelledby={id} className="subject-grid mt-4 grid items-start gap-x-10 sm:grid-cols-2">
        {items.map((item, i) => {
          const Icon = item.icon ? subjectIcons[item.icon] ?? subjectIcons.book : null;
          return (
            <motion.li
              key={item.id}
              className="group border-b border-line"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-4 py-4 transition-transform duration-300 ease-out group-hover:translate-x-2">
                <span aria-hidden="true" className="w-6 text-xs font-semibold tabular-nums text-muted">{pad(i + 1)}</span>
                {Icon ? (
                  <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-accent transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-onaccent">
                    <Icon size={18} />
                  </span>
                ) : null}
                <span className="font-display text-lg font-medium leading-snug sm:text-xl">{item.name}</span>
              </div>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}

/**
 * Vertical timeline. A thin accent line draws down the rail as the block scrolls through view.
 * Entries are generic: { id, title, subtitle, meta, ghost, paragraphs, listTitle, list, tags }.
 * Optional parts render only when present, so an entry never shows an empty heading or a fake date.
 */
export default function Timeline({ entries }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0, 1]);

  return (
    <div ref={ref} className="relative">
      <span aria-hidden="true" className="absolute bottom-0 left-[11px] top-3 w-0.5 bg-line" />
      <motion.span aria-hidden="true" style={{ scaleY, originY: 0 }} className="absolute bottom-0 left-[11px] top-3 w-0.5 bg-accent" />
      <ol className="space-y-16">
        {entries.map((entry) => (
          <li key={entry.id} className="relative pl-12 sm:pl-16">
            <span aria-hidden="true" className="absolute left-0 top-2 grid h-6 w-6 place-items-center rounded-full border-2 border-accent bg-bg">
              <span className="h-2 w-2 rounded-full bg-accent" />
            </span>

            <div className="relative">
              {entry.ghost ? (
                <span
                  aria-hidden="true"
                  className="text-outline pointer-events-none absolute right-0 top-[4.25rem] select-none font-display text-[6.5rem] font-extrabold leading-none [--stroke:rgb(var(--c-muted)/0.3)] sm:top-12 sm:text-[10rem]"
                >
                  {entry.ghost}
                </span>
              ) : null}
              <h4 className="relative max-w-[18ch] font-display text-3xl font-extrabold leading-[1.05] sm:text-5xl">{entry.title}</h4>
              {entry.subtitle ? <p className="serif-italic relative mt-3 text-2xl text-muted sm:text-3xl">{entry.subtitle}</p> : null}
              {entry.meta ? <p className="relative mt-3 text-sm font-medium tabular-nums text-muted">{entry.meta}</p> : null}
            </div>

            {entry.paragraphs?.length ? (
              <div className="mt-6 max-w-[40rem] space-y-4 text-lg leading-relaxed text-muted">
                {entry.paragraphs.map((p) => (<p key={p}>{p}</p>))}
              </div>
            ) : null}

            {entry.list?.length ? <ListRows id={`${entry.id}-list`} title={entry.listTitle} items={entry.list} /> : null}

            {entry.tags?.length ? (
              <ul className="mt-8 flex flex-wrap gap-2" aria-label="Technologies">
                {entry.tags.map((t) => (<TechTag key={t.name} tech={t} />))}
              </ul>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
