import React from 'react';

// ── THE OPENING PRINTS ITS OWN FIGURES ─────────────────────────────────────────
// The map opened with a headline and a paragraph of good prose, and then showed a planet.
// A reader had to take the argument on the prose's word until they reached the plate, and
// the two facts the plate actually rests on — how much of the record is on it, and how much
// of the record is honestly not — were printed at the very foot of the page in small type,
// as a colophon.
//
// So the opening carries them now, above the fold, in the record's own manner: a rule of
// figures with hairline separators, the figure large and the label small, no cards, no
// pills, no icons. Every number is read from the same queries the plate reads, so the
// opening and the foot can never disagree. Nothing is rounded up, nothing is called
// "people" when it is reads, and a figure the server could not answer is left out rather
// than printed as a zero — the record's rule about gaps, applied to its own arithmetic.
//
// Colour is inherited rather than set: this band is paper on a desk and ink on a phone, and
// a figure that only works on one of them is a figure half the readers cannot see.
export default function MapOpeningFigures({ publishedTotal, unplaced, stats }) {
  const placed = publishedTotal && unplaced ? publishedTotal - unplaced.unplaced : null;
  const figures = [
    { figure: placed, label: 'Standing on the plate' },
    { figure: unplaced?.unplaced, label: 'No place named' },
    { figure: Array.isArray(stats?.countries) ? stats.countries.length : null, label: 'Places read from' },
    { figure: stats?.total_views, label: 'Reads, not readers' },
  ].filter((f) => typeof f.figure === 'number' && Number.isFinite(f.figure));

  if (!figures.length) return null;

  return (
    <dl className="mt-6 flex flex-wrap items-start gap-y-4">
      {figures.map((f, i) => (
        <React.Fragment key={f.label}>
          {i > 0 && (
            <span
              aria-hidden="true"
              className="mx-5 hidden w-px self-stretch opacity-25 sm:block"
              style={{ background: 'currentColor' }}
            />
          )}
          <div className="min-w-0 pr-7 sm:pr-0">
            <dt className="sr-only">{f.label}</dt>
            <dd>
              <span
                className="block"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(26px, 5vw, 38px)',
                  lineHeight: 1,
                  letterSpacing: '-0.02em',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {f.figure.toLocaleString('en-GB')}
              </span>
              <span className="mt-1 block font-record-ui text-[10px] font-bold uppercase tracking-[0.16em] opacity-70">
                {f.label}
              </span>
            </dd>
          </div>
        </React.Fragment>
      ))}
    </dl>
  );
}