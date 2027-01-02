import { useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import type { Picture } from '../../lib/images';
import Devices, { type Screens } from './Devices';
import ProjectPanel from './ProjectPanel';
import type { PlaceholderKind } from './Placeholders';
import './gallery.css';

export interface ProjectCard {
  id: string;
  title: string;
  tagline: string;
  summary: string;
  points: string[];
  kind: string;
  role: string;
  client?: string;
  quote?: { text: string; by: string };
  tools: string[];
  color: string;
  sample: boolean;
  placeholder: PlaceholderKind;
  screens: Screens;
  gallery: Picture[];
  demoUrl?: string;
  codeUrl?: string;
}

const filters = [
  { label: 'All', test: () => true },
  { label: 'Client work', test: (project: ProjectCard) => Boolean(project.client) },
  { label: 'Personal projects', test: (project: ProjectCard) => !project.client },
];

const FIRST_LOOK = 3;

/** Columns out of 12 for each card, so any number of projects fills its rows. */
function spanOf(index: number, count: number) {
  if (count < 3) return 12 / count;
  if (index < 3) return index === 0 ? 7 : 5;
  const rest = count - 3;
  if (rest === 1) return 12;
  // Leftovers that would not fill a row of three become pairs at the end.
  const pairs = { 0: 0, 1: 4, 2: 2 }[rest % 3] ?? 0;
  return index >= count - pairs ? 6 : 4;
}

/** Lets cards glide to their new places where the browser supports it. */
function animate(update: () => void) {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || still) update();
  else document.startViewTransition(() => flushSync(update));
}

/** Picture cards, like rooms on a hotel site. Picking one opens its panel. */
export default function ProjectGallery({ projects }: { projects: ProjectCard[] }) {
  const [selected, setSelected] = useState(projects[0]);
  const [filter, setFilter] = useState(filters[0]);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  const matching = projects.filter(filter.test);
  const shown = expanded ? matching : matching.slice(0, FIRST_LOOK);

  const open = (event: MouseEvent, project: ProjectCard) => {
    // The card is a real link, so opening it in a new tab still works.
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    flushSync(() => setSelected(project));
    dialog.current?.showModal();
  };

  return (
    <>
      <div className="rooms-filters" role="group" aria-label="Filter projects">
        {filters.map((item) => (
          <button
            key={item.label}
            type="button"
            aria-pressed={item.label === filter.label}
            onClick={() => animate(() => setFilter(item))}
          >
            {item.label} <span>{projects.filter(item.test).length}</span>
          </button>
        ))}
      </div>
      <div className="rooms">
        {shown.map((project, index) => (
          <a
            key={project.id}
            className={index === 0 && shown.length > 2 ? 'room large' : 'room'}
            href={`/work/${project.id}`}
            aria-haspopup="dialog"
            style={
              {
                '--ad': project.color,
                '--span': spanOf(index, shown.length),
                viewTransitionName: `project-${project.id}`,
              } as CSSProperties
            }
            onClick={(event) => open(event, project)}
          >
            <span className="room-picture">
              <Devices title={project.title} screens={project.screens} placeholder={project.placeholder} />
            </span>
            <span className="room-text">
              <span>
                <strong>{project.title}</strong>
                <span>
                  {project.client ? 'Client work' : 'Personal project'}, {project.kind}
                  {project.sample && ' (sample project)'}
                </span>
              </span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" />
              </svg>
            </span>
          </a>
        ))}
      </div>
      {matching.length > FIRST_LOOK && (
        <div className="rooms-more">
          <button type="button" className="button" aria-expanded={expanded} onClick={() => animate(() => setExpanded(!expanded))}>
            {expanded ? 'Show fewer' : `Show all ${matching.length} projects`}
          </button>
        </div>
      )}
      <ProjectPanel ref={dialog} project={selected} />
    </>
  );
}
