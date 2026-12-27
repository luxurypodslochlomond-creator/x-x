import React from 'react';
import { goalNumberInk } from '@/components/climate/cartoons/goalColours';
import readingsForDrawings from '@/components/climate/cartoons/entryGoals';

// ── THE ENTRY, READ AGAINST THE GOALS ────────────────────────────────────────
// Brian, 27 December: "goals colour right and connected coolasfuck". Every drawing on the
// wall is read against the seventeen goals, and the record prints the reason for each
// placement. Until now that reading lived only in the room of cartoons, so the entry the
// drawing answers had no idea it had been read against Goal 7 or Goal 14.
//
// So the reading travels to the entry with the drawing. Each goal wears the United Nations'
// own published colour, taken from goalColours.js rather than picked here, and the number
// takes ink or white by the colour's own luminance — the same rule the wall uses, so a
// reader who met Goal 7 in Bonn, or on the goal's own page, meets the same yellow here.
//
// Three things are said plainly, because this is the one place on the record where an
// outside body's colours are used:
//   · the colour is a link to that goal's own page, and nothing else;
//   · the reading is the record's, not the artist's claim and not the United Nations';
//   · the reason is printed, so a reader can argue with the placement instead of taking it.
//
// It prints nothing at all when no drawing on this entry has been read onto a goal. An empty
// block would be the record claiming a connection it cannot show.
const goalUrl = (n) => `https://sdgs.un.org/goals/goal${n}`;

export default function EntryGoalReadings({ drawings }) {
  const readings = readingsForDrawings(drawings);
  if (!readings.length) return null;

  return (
    <section className="mt-6 border-l-[3px] border-record-ink pl-3.5">
      <p className="font-record-ui text-[11px] font-extrabold uppercase tracking-[0.18em] text-record-ink/70">
        Read against the goals · {readings.length}
      </p>

      <p className="mt-1.5 max-w-[54ch] text-[13.5px] leading-relaxed text-record-ink/75">
        The record reads each drawing on the wall against the seventeen goals, and writes its
        reason. These are the goals the drawings about this entry were read onto. The colour is
        each goal&rsquo;s own published colour and opens the goal&rsquo;s page; the reading is the
        record&rsquo;s, not the artist&rsquo;s, and the United Nations has not endorsed it.
      </p>

      <ul className="mt-3 flex flex-col gap-2.5">
        {readings.map((reading) => (
          <li key={reading.n} className="flex items-start gap-2.5">
            <a
              href={goalUrl(reading.n)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Goal ${reading.n}: ${reading.name}`}
              className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border-2 border-record-ink font-record-ui text-[13px] font-extrabold tabular-nums"
              style={{ backgroundColor: reading.colour || undefined, color: goalNumberInk(reading.n) }}
            >
              {reading.n}
            </a>
            <div className="min-w-0">
              <a
                href={goalUrl(reading.n)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-record-ui text-[13px] font-bold text-record-ink underline decoration-record-ink/30 underline-offset-2 hover:decoration-record-red"
              >
                {reading.name}
              </a>
              <p className="mt-0.5 max-w-[52ch] text-[12.5px] leading-snug text-record-muted">
                {reading.why}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}