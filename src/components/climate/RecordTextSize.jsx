import React, { useEffect, useState } from 'react';

// ── THE READER SETS THE SIZE ────────────────────────────────────────────────────
// Brian, 8 December: "Janine older bro… she needs fitting." The record's prose was set at
// seventeen pixels and that is right for most people, but "right for most people" is a
// guess about somebody else's eyes, and the person the record was built for is the one
// who should not have to guess with it.
//
// Three steps, on the masthead, beside the tongue — because the tongue already changes how
// the record speaks, and this changes how loudly. It is remembered on the reader's own
// device and nowhere else: no account, no cookie, no record of who needed it. Pinching the
// page zooms the masthead and the plates along with the words; this changes the words.
const STEPS = [
  { id: 'base', label: 'A', px: 13, title: 'Standard size' },
  { id: 'lg', label: 'A', px: 16, title: 'Larger' },
  { id: 'xl', label: 'A', px: 19, title: 'Largest' },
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

  const choose = (id) => {
    setSize(id);
    if (id === 'base') document.documentElement.removeAttribute('data-record-reading-size');
    else document.documentElement.setAttribute('data-record-reading-size', id);
    try { localStorage.setItem(KEY, id); } catch { /* a private window keeps it for the visit only */ }
  };

  return (
    <div
      role="group"
      aria-label="Reading size"
      className="flex items-center gap-0.5"
    >
      {STEPS.map((step) => {
        const on = size === step.id;
        return (
          <button
            key={step.id}
            type="button"
            onClick={() => choose(step.id)}
            aria-pressed={on}
            title={step.title}
            aria-label={step.title}
            className={`flex h-11 w-9 items-center justify-center font-display leading-none transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-record-mark ${
              on
                ? 'text-record-mark underline decoration-record-mark decoration-2 underline-offset-4'
                : tone === 'paper' ? 'text-record-paper/70 hover:text-record-paper' : 'text-record-ink/60 hover:text-record-ink'
            }`}
            style={{ fontSize: step.px }}
          >
            {step.label}
          </button>
        );
      })}
    </div>
  );
}