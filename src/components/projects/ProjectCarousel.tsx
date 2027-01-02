import { useEffect, useRef, useState, type CSSProperties } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Devices, { type Screens } from './Devices';
import type { PlaceholderKind } from './Placeholders';
import './carousel.css';

export interface ProjectAd {
  id: string;
  title: string;
  tagline: string;
  points: string[];
  kind: string;
  color: string;
  sample: boolean;
  placeholder: PlaceholderKind;
  screens: Screens;
}

export default function ProjectCarousel({ projects }: { projects: ProjectAd[] }) {
  const [viewport, embla] = useEmblaCarousel({ loop: true, align: 'center', duration: 32 });
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const root = useRef<HTMLElement>(null);
  const onScreen = useOnScreen(root);

  useEffect(() => {
    if (!embla) return;
    const sync = () => setActive(embla.selectedScrollSnap());
    embla.on('select', sync);
    return () => {
      embla.off('select', sync);
    };
  }, [embla]);

  return (
    <section
      ref={root}
      className="carousel"
      aria-roledescription="carousel"
      aria-label="Projects"
      data-playing={playing && onScreen}
    >
      <div className="carousel-view" ref={viewport}>
        <div className="carousel-track">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="ad"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${projects.length}: ${project.title}`}
              data-active={index === active}
              inert={index !== active}
              style={{ '--ad': project.color } as CSSProperties}
            >
              <div className="ad-text">
                <p className="ad-kind">
                  {project.kind}
                  {project.sample && ' (sample project)'}
                </p>
                <h3>{project.tagline}</h3>
                <ul>
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <a className="button" href={`/work/${project.id}`}>
                  See how I built it
                </a>
              </div>
              <Devices title={project.title} screens={project.screens} placeholder={project.placeholder} />
            </article>
          ))}
        </div>
      </div>

      <div className="wrap carousel-controls">
        <div className="carousel-tabs">
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              aria-current={index === active}
              onClick={() => embla?.scrollTo(index)}
            >
              {/* The filling bar is the timer: when it ends, the next project slides in. */}
              <span className="carousel-progress" aria-hidden="true">
                {index === active && <i key={active} onAnimationEnd={() => embla?.scrollNext()} />}
              </span>
              <span className="carousel-name">{project.title}</span>
            </button>
          ))}
        </div>
        <div className="carousel-buttons">
          <IconButton label="Previous project" path="M14 5l-7 7 7 7" onClick={() => embla?.scrollPrev()} />
          <IconButton
            label={playing ? 'Pause the slideshow' : 'Play the slideshow'}
            path={playing ? 'M9 6v12M15 6v12' : 'M9 6l8 6-8 6z'}
            onClick={() => setPlaying(!playing)}
          />
          <IconButton label="Next project" path="M10 5l7 7-7 7" onClick={() => embla?.scrollNext()} />
        </div>
      </div>
    </section>
  );
}

function IconButton({ label, path, onClick }: { label: string; path: string; onClick: () => void }) {
  return (
    <button type="button" aria-label={label} onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={path} />
      </svg>
    </button>
  );
}

/** Keeps the slideshow still until a visitor has scrolled to it. */
function useOnScreen(ref: React.RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.5 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return visible;
}
