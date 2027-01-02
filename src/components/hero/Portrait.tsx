import { useRef, type PointerEvent } from 'react';
import type { Picture } from '../../lib/images';
import Logo, { type LogoData } from '../Logo';

interface Props {
  name: string;
  photo?: Picture;
  logos: LogoData[];
}

/** The portrait card and its logos drift at different depths as the pointer moves. */
export default function Portrait({ name, photo, logos }: Props) {
  const stage = useRef<HTMLDivElement>(null);

  // Written straight to CSS variables, so moving the pointer never re-renders React.
  const move = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || !stage.current) return;
    const box = stage.current.getBoundingClientRect();
    stage.current.style.setProperty('--x', String((event.clientX - box.left) / box.width - 0.5));
    stage.current.style.setProperty('--y', String((event.clientY - box.top) / box.height - 0.5));
  };
  const reset = () => {
    stage.current?.style.setProperty('--x', '0');
    stage.current?.style.setProperty('--y', '0');
  };

  return (
    <div className="portrait" ref={stage} onPointerMove={move} onPointerLeave={reset}>
      <div className="portrait-plane" />
      <div className="portrait-card">
        {photo ? <img {...photo} alt={`Portrait of ${name}`} /> : <Placeholder />}
      </div>
      {logos.map((logo, index) => (
        <div className={`portrait-chip chip-${index}`} key={logo.name}>
          <div>
            <Logo {...logo} />
          </div>
        </div>
      ))}
    </div>
  );
}

function Placeholder() {
  return (
    <svg viewBox="0 0 400 480" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Placeholder for your photo">
      <rect width="400" height="480" fill="#ffc9d1" />
      <circle cx="292" cy="128" r="74" fill="#ffe3e6" />
      <path d="M22 480c4-104 62-150 178-150s174 46 178 150z" fill="#4b2f57" />
      <path d="M200 330c116 0 174 46 178 150H262c8-60-14-112-62-150z" fill="#3a2344" />
      <path d="M162 262h76v78c-18 30-58 30-76 0z" fill="#c98468" />
      <path d="M238 262v42c-28 14-52 12-76-4v-38z" fill="#b06f55" />
      <path d="M128 176c0-62 30-96 74-96s72 34 72 96c0 66-34 114-72 114s-74-48-74-114z" fill="#e0a184" />
      <path d="M214 81c38 6 60 40 60 95 0 62-30 108-65 113 26-40 34-130 5-208z" fill="#d08f72" />
      <path d="M118 190c-18-88 22-138 92-136 62 0 92 46 74 134-8-34-18-52-34-66-36 14-82 12-106-6-12 18-22 40-26 74z" fill="#1c1020" />
      <path d="M150 338c20 34 80 34 100 0l14 8c-22 48-106 48-128 0z" fill="#ff8fa3" />
    </svg>
  );
}
