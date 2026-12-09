import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Section from '../../components/common/Section.jsx';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import Modal from '../../components/common/Modal.jsx';
import Reveal from '../../components/animations/Reveal.jsx';
import { projects, projectFilters, projectStatuses, projectsMeta } from '../../data/projects.js';
import { selectPublished } from '../../utils/content.js';
import ProjectCard from './ProjectCard.jsx';
import ProjectFilters from './ProjectFilters.jsx';
import ProjectDetail from './ProjectDetail.jsx';

const pad = (n) => String(n).padStart(2, '0');

// Asymmetrical placement on desktop, by position in the visible list.
const placement = [
  'lg:col-span-7',
  'lg:col-span-5 lg:mt-24',
  'lg:col-span-5',
  'lg:col-span-7 lg:mt-16',
  'lg:col-span-8 lg:col-start-3',
];

export default function Projects() {
  const published = useMemo(() => selectPublished(projects), []);
  const filters = useMemo(() => selectPublished(projectFilters), []);
  const numbers = useMemo(() => Object.fromEntries(published.map((p, i) => [p.id, pad(i + 1)])), [published]);

  const [filter, setFilter] = useState('all');
  const [openId, setOpenId] = useState(null);

  const visible = filter === 'all' ? published : published.filter((p) => p.categories?.includes(filter));
  const openIndex = visible.findIndex((p) => p.id === openId);
  const open = openIndex >= 0 ? visible[openIndex] : null;

  return (
    <Section id="projects" labelledBy="projects-title" tone="ink">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <Reveal>
          <SectionHeading id="projects-title" title={projectsMeta.title} intro={projectsMeta.intro} />
        </Reveal>
        <ProjectFilters filters={filters} active={filter} onChange={setFilter} shown={visible.length} total={published.length} />
      </div>

      <ul className="mt-14 grid grid-cols-1 items-start gap-6 md:grid-cols-12 lg:mt-20 lg:gap-8">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project, i) => (
            <motion.li
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className={`md:col-span-6 ${placement[i % placement.length]}`}
            >
              <ProjectCard
                project={project}
                number={numbers[project.id]}
                status={projectStatuses[project.status]}
                onOpen={() => setOpenId(project.id)}
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <Modal open={Boolean(open)} onClose={() => setOpenId(null)} labelledBy="project-dialog-title">
        {open ? (
          <ProjectDetail
            project={open}
            number={numbers[open.id]}
            status={projectStatuses[open.status]}
            position={openIndex + 1}
            total={visible.length}
            prev={visible[(openIndex - 1 + visible.length) % visible.length]}
            next={visible[(openIndex + 1) % visible.length]}
            onNavigate={setOpenId}
            onClose={() => setOpenId(null)}
          />
        ) : null}
      </Modal>
    </Section>
  );
}
