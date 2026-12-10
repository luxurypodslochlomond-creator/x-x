import React, { useEffect, useState } from 'react';

// ── THE READER SETS THE SIZE, IN THE RECORD'S OWN VOICE ────────────────────────
// Brian, 8 December: "Janine older bro… she needs fitting." Then, looking at the masthead:
// three A's in a row read like a browser's accessibility widget — the record pointing at
// its reader's eyes and saying "you look like you need this". He was right. Then the first
// fix left one big A sitting alone under the doors, which was still a letter announcing
// itself. His words: "still got one big a."
//
// So there is no letter at all now. It is a line of the record's own mono, saying what it
// does: reading · plain. Tap it and it says larger, then largest, and remembers. It reads
// as a caption in the imprint — the record talking about itself — not as a control telling
// a reader they look old. Nobody is told they need it; a reader who wants it finds it.
//
// The three sizes, the storage key and the attribute are exactly as they were, so a reader
// who already set a size keeps it, and the words are unchanged: this only changes the door.
const STEPS = [
  { id: 'base', word: 'plain', title: 'Standard size' },
  { id: 'lg', word: 'larger', title: 'Larger' },
  { id: 'xl', word: 'largest', title: 'Largest' },
];

const KEY = 'record-reading-size';

export default function RecordTextSize({ tone = 'ink', compact = false }) {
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

  const quiet = tone === 'paper' ? 'text-record-paper/55' : 'text-record-muted';

  return (
    <button
      type="button"
      data-no-translate
      onClick={() => choose(next.id)}
      title={`${current.title} — tap for ${next.title.toLowerCase()}`}
      aria-label={`Reading size: ${current.title}. Tap for ${next.title.toLowerCase()}.`}
      className={`inline-flex items-center gap-1.5 py-1.5 leading-none transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-record-mark ${compact ? 'font-record-ui text-[11px] font-medium' : 'font-mono text-[9px] uppercase tracking-[0.22em]'} ${quiet}`}
    >
      <span aria-hidden="true">{compact ? 'Reading' : 'reading'}</span>
      <span aria-hidden="true" className={compact ? 'sr-only' : index > 0 ? 'text-record-mark' : ''}>{current.word}</span>
    </button>
  );
}