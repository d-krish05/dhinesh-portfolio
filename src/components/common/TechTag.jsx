import TechLogo from './TechLogo.jsx';

export default function TechTag({ tech }) {
  return (
    <li className="inline-flex items-center gap-2 rounded-pill border border-line px-3 py-1.5 text-sm">
      {tech.icon || tech.iconUrl ? <TechLogo icon={tech.icon} iconUrl={tech.iconUrl} name={tech.name} size={16} /> : null}
      {tech.name}
    </li>
  );
}
