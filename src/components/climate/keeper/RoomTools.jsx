import React from 'react';

// ── THE TWO TOOLS, OUT OF THE ROW OF DOORS ─────────────────────────────────────
// Brian, 3 December: "make it simpler … anyone coming in as a keeper should be blown away
// with our simplicity."
//
// The room had five doors standing shoulder to shoulder — Decide, Check, People, Record,
// Wall — and three of them are a day's work while two are the record's own tool cupboard:
// the counts and where a claim came from, and the desk that ties a drawing to an entry.
// Set in the same row, they made a keeper choose between five equal-looking things when
// only three of them are ever waiting for her.
//
// The three doors stay at the top. These two are named once, plainly, at the foot of the
// work, and they open exactly the rooms they opened before — nothing is hidden and no
// address has changed.
const TOOLS = [
  { id: 'record', word: 'Counts & sources', line: 'what the record holds, and where a claim comes from' },
  { id: 'wall', word: 'The wall', line: 'tie a drawing to the entry it answers' },
];

export default function RoomTools({ view, onView }) {
  return (
    <nav aria-label="The record's own tools" className="mt-8 border-t border-record-ink/20 pt-4">
      <p
        className="text-[10.5px] uppercase leading-none tracking-[0.16em] text-record-muted"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        Not today&rsquo;s work &mdash; the record&rsquo;s own tools
      </p>
      <div className="mt-2 divide-y divide-record-ink/10">
        {TOOLS.map(({ id, word, line }) => {
          const on = view === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onView(id)}
              aria-pressed={on}
              className="flex min-h-[48px] w-full items-baseline gap-3 py-3 text-left"
            >
              <span
                className="shrink-0 text-[14px] font-semibold"
                style={{ color: on ? '#b3261e' : '#141210', fontFamily: 'var(--font-body)' }}
              >
                {word}
              </span>
              <span className="text-[12.5px] leading-snug text-record-muted">{line}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}