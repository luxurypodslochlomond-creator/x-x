import React, { useEffect, useState } from 'react';

// ── THE READER SETS THE SIZE, WITHOUT BEING TOLD THEY NEED TO ──────────────────
// Brian, 8 December: "Janine older bro… she needs fitting." Then, an hour later, looking
// at it in the masthead: three A's in a row read like a browser's accessibility widget —
// the record pointing at its reader's eyes and saying "you look like you need this".
// He is right. Nothing was wrong with the choice; the clothes were wrong.
//
// So it is one mark now, and the mark is the thing it does: a single A, set at the size
// the reader has chosen, that steps to the next size when tapped and remembers it. At rest
// it reads as typography — a letter on a masthead — not as a diagnosis. Nobody is told they
// need it; a reader who wants it finds it, and one who doesn't never sees a control at all.
//
// The three sizes, the storage key and the attribute are exactly as they were, so a reader
// who already set a size keeps it, and the words are unchanged: this only changes the door.
const STEPS = [
  { id: 'base', px: 14, title: 'Standard size' },
  { id: 'lg', px: 17, title: 'Larger' },
  { id: 'xl', px: 20, title: 'Largest' },
];

const KEY = 'record-reading-size';

export default function RecordTextSize({ tone = 'ink' }) {
  const [size, setSize] = useState('base');

  // The choice is applied before the first paint of the words it affects, so a reader who
  // set the largest size never watches the page start small and grow.
  useEffect(() => {
    const saved = (() => { try { return localStorage.getItem(KEY); } catch { return null; } })();
    if (saved && saved !== 'base') {
      document.documentElement.setAttribute('data-record-reading-size', saved);
      setSize(saved);
    }
  }, []);

  const index = Math.max(0, STEPS.findIndex((step) => step.id === size));
  const current = STEPS[index];
  const next = STEPS[(index + 1) % STEPS.length];

  const choose = (id) => {
    setSize(id);
    if (id === 'base') document.documentElement.removeAttribute('data-record-reading-size');
    else document.documentElement.setAttribute('data-record-reading-size', id);
    try { localStorage.setItem(KEY, id); } catch { /* a private window keeps it for the visit only */ }
  };

  return (
    <button
      type="button"
      onClick={() => choose(next.id)}
      title={`${current.title} — tap for ${next.title.toLowerCase()}`}
      aria-label={`Reading size: ${current.title}. Tap for ${next.title.toLowerCase()}.`}
      className={`flex h-11 w-9 items-center justify-center font-display leading-none transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-record-mark ${
        tone === 'paper' ? 'text-record-paper/75 hover:text-record-paper' : 'text-record-ink/70 hover:text-record-ink'
      }`}
    >
      <span
        className={`transition-[font-size] duration-200 ${index > 0 ? 'text-record-mark' : ''}`}
        style={{ fontSize: current.px }}
      >
        A
      </span>
    </button>
  );
}