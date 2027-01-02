import type { CSSProperties } from 'react';
import Logo, { type LogoData } from '../Logo';
import './skills.css';

// Enough repeats that even a very wide screen never shows a gap.
const COPIES = 6;

/** Rows of logos gliding in opposite directions. Hovering a logo stops its row and shows its name. */
export default function LogoCarousel({ rows }: { rows: LogoData[][] }) {
  return (
    <div className="logos">
      {rows.map((logos, row) => (
        <div className="logos-row" key={row}>
          <div className="logos-track" style={{ '--time': `${logos.length * 5}s` } as CSSProperties}>
            {Array.from({ length: COPIES }, (_, copy) => (
              // Only the first set is read out; the rest are visual repeats.
              <ul key={copy} aria-hidden={copy > 0}>
                {logos.map((logo) => (
                  <li key={logo.name} data-name={logo.name}>
                    <Logo {...logo} />
                    <span className="sr">{logo.name}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
