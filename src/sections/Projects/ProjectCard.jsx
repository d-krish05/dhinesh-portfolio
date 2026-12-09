import { ArrowUpRight } from 'lucide-react';
import StatusChip from '../../components/common/StatusChip.jsx';
import TechTag from '../../components/common/TechTag.jsx';
import ProjectArt from './ProjectArt.jsx';

/** Whole card is one click target: the title button is stretched over it with an ::after overlay. */
export default function ProjectCard({ project, number, status, onOpen }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-blob border border-line bg-surface transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:shadow-capsule has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent">
      <div className="relative">
        <ProjectArt art={project.art} image={project.image} title={project.title} />
        <span className="absolute left-5 top-4 rounded-pill bg-bg/90 px-3 py-1 font-display text-xs font-bold tabular-nums text-fg backdrop-blur">
          {number}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <p className="text-sm text-muted">{project.categoryLabel}</p>
          <StatusChip status={status} />
        </div>

        <h3 className="font-display text-2xl font-bold leading-tight sm:text-3xl">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={onOpen}
            className="text-left outline-none after:absolute after:inset-0 after:content-['']"
          >
            {project.title}
          </button>
        </h3>

        <p className="text-muted">{project.summary}</p>

        <ul className="flex flex-wrap gap-2" aria-label="Technologies">
          {project.technologies?.map((tech) => (
            <TechTag key={tech.name} tech={tech} />
          ))}
        </ul>

        <span aria-hidden="true" className="mt-auto flex items-center gap-3 pt-3 font-display text-sm font-medium">
          View details
          <span className="grid h-9 w-9 place-items-center rounded-full bg-fg text-bg transition-transform duration-500 ease-out group-hover:rotate-45">
            <ArrowUpRight size={16} />
          </span>
        </span>
      </div>
    </article>
  );
}
