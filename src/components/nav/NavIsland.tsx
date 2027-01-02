import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './nav.css';

const links = [
  { id: 'top', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'certifications', label: 'Certs', name: 'Certifications', page: true },
  { id: 'contact', label: 'Contact' },
];

/** A floating glass bar. Its lens glides to whichever section is on screen. */
export default function NavIsland() {
  const active = useActiveSection();
  const bar = useRef<HTMLDivElement>(null);
  const [lens, setLens] = useState<CSSProperties>({ opacity: 0 });

  useEffect(() => {
    const place = () => {
      const link = bar.current?.querySelector<HTMLElement>('[aria-current]');
      setLens(link ? { width: link.offsetWidth, transform: `translateX(${link.offsetLeft}px)` } : { opacity: 0 });
    };
    place();
    // Also covers the web font arriving and the window changing size.
    const observer = new ResizeObserver(place);
    if (bar.current) observer.observe(bar.current);
    return () => observer.disconnect();
  }, [active]);

  return (
    <header className="island">
      <nav aria-label="Main">
        <div className="island-bar" ref={bar}>
          <span className="island-lens" style={lens} aria-hidden="true" />
          {links.map(({ id, label, name, page }) => (
            <a key={id} href={page ? `/${id}` : `/#${id}`} aria-label={name} aria-current={id === active ? 'true' : undefined}>
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

function useActiveSection() {
  const [active, setActive] = useState('');

  useEffect(() => {
    const sections = [...document.querySelectorAll('main > section')];
    const linked = (section: Element) => links.some(({ id }) => id === section.id);
    // Other pages have none of the sections. Case studies belong to Work.
    if (!sections.some(linked)) {
      setActive(location.pathname.startsWith('/certifications') ? 'certifications' : 'work');
      return;
    }
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        // The last one wins, because later sections slide over earlier ones.
        // A section without a link of its own counts as the linked one before it.
        const last = sections.findLastIndex((section) => visible.has(section));
        const current = sections.slice(0, last + 1).findLast(linked);
        if (current) setActive(current.id);
      },
      { rootMargin: '-40% 0px -59% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}
