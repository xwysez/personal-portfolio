import { useEffect, useState, type CSSProperties, type ReactNode, type Ref } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { DesktopPlaceholder, PhonePlaceholder } from './Placeholders';
import type { ProjectCard } from './ProjectGallery';
import './panel.css';

interface Shot {
  label: string;
  phone?: boolean;
  view: ReactNode;
}

/** Real pictures when there are any, otherwise the two drawn screens. */
function shotsOf({ title, screens, gallery, placeholder }: ProjectCard): Shot[] {
  const shots: Shot[] = [];
  if (screens.desktop) shots.push({ label: 'Computer', view: <img {...screens.desktop} alt={`${title} on a computer`} /> });
  if (screens.phone) shots.push({ label: 'Phone', phone: true, view: <img {...screens.phone} alt={`${title} on a phone`} /> });
  gallery.forEach((picture, i) =>
    shots.push({ label: `Picture ${i + 1}`, view: <img {...picture} alt={`${title}, picture ${i + 1}`} /> }),
  );
  if (shots.length > 0) return shots;
  return [
    { label: 'Computer', view: <DesktopPlaceholder kind={placeholder} /> },
    { label: 'Phone', phone: true, view: <PhonePlaceholder kind={placeholder} /> },
  ];
}

export default function ProjectPanel({ project, ref }: { project: ProjectCard; ref: Ref<HTMLDialogElement> }) {
  return (
    <dialog
      ref={ref}
      className="panel"
      aria-labelledby="panel-title"
      style={{ '--ad': project.color } as CSSProperties}
      // A click on the dialog itself, not its contents, is a click on the backdrop.
      onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
    >
      <div className="panel-body">
        <form method="dialog">
          <button className="panel-close" aria-label="Close">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </form>
        <Shots key={project.id} shots={shotsOf(project)} />
        <div className="panel-text">
          <p>
            {project.client ? 'Client work' : 'Personal project'}, {project.kind}
            {project.sample && ' (sample project)'}
          </p>
          <h3 id="panel-title">{project.title}</h3>
          <p className="panel-lead">{project.tagline}.</p>
          <p>{project.summary}</p>
          <ul className="panel-points">
            {project.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          {project.quote && (
            <blockquote>
              “{project.quote.text}” <cite>{project.quote.by}</cite>
            </blockquote>
          )}
          <dl>
            {project.client && (
              <div>
                <dt>Client</dt>
                <dd>{project.client}</dd>
              </div>
            )}
            <div>
              <dt>My role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Built with</dt>
              <dd>{project.tools.join(', ')}</dd>
            </div>
          </dl>
          <div className="panel-actions">
            {project.demoUrl && <a className="button accent" href={project.demoUrl}>Open the live demo</a>}
            <a className="button" href={`/work/${project.id}`}>Read the full story</a>
            {project.codeUrl && <a className="button ghost" href={project.codeUrl}>View the code</a>}
          </div>
        </div>
      </div>
    </dialog>
  );
}

function Shots({ shots }: { shots: Shot[] }) {
  const [viewport, embla] = useEmblaCarousel({ loop: shots.length > 2 });
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!embla) return;
    const sync = () => setActive(embla.selectedScrollSnap());
    embla.on('select', sync);
    return () => {
      embla.off('select', sync);
    };
  }, [embla]);

  return (
    <div className="shots">
      <div className="shots-view" ref={viewport}>
        <div className="shots-track">
          {shots.map((shot) => (
            <div className={shot.phone ? 'shot phone' : 'shot'} key={shot.label}>
              <div>{shot.view}</div>
            </div>
          ))}
        </div>
      </div>
      {shots.length > 1 && (
        <div className="shots-thumbs">
          {shots.map((shot, index) => (
            <button
              key={shot.label}
              type="button"
              aria-label={`Show picture: ${shot.label}`}
              aria-current={index === active}
              onClick={() => embla?.scrollTo(index)}
            >
              <span aria-hidden="true">{shot.view}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
