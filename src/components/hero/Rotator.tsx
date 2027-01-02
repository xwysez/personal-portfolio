import { useEffect, useState } from 'react';

const HOLD_MS = 2200;
const ROUNDS = 2;

/** Cycles through the words twice, then rests on the first so it never distracts from reading. */
export default function Rotator({ words }: { words: string[] }) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (tick >= words.length * ROUNDS) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setTimeout(() => setTick((value) => value + 1), HOLD_MS);
    return () => clearTimeout(timer);
  }, [tick, words.length]);

  return (
    <span className="rotator">
      <span className="sr">{words.join(', ')}</span>
      <span key={tick} aria-hidden="true">
        {words[tick % words.length]}
      </span>
    </span>
  );
}
