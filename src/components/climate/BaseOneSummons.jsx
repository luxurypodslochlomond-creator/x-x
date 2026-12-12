import React from 'react';
import { Link } from 'react-router-dom';
import useRecordFaults from '@/hooks/useRecordFaults';
import { MarkBaseOne } from '@/components/climate/RecordFootMarks';

// ── STILL OPEN, IN BASE 1'S OWN ROOM ─────────────────────────────────────────
// It was headed "the score" for an hour. Brian asked twice whether that was the right word,
// and it is not: a score is a competition, and a record that refuses to rank anybody cannot
// keep one. On this record a score is also what a musician reads. "Still open" is the fact.
// Brian, 12 December: "Bri needs to know score, what needs sorting."
//
// The record has counted its own faults for a while, and the count was only ever printed on
// the page for a reader who is checking us — a page a keeper opens when somebody else asks
// a hard question, which is to say almost never. The one person who needs the number daily
// was the one person who had to go looking for it.
//
// So it stands at Base 1's own door, in one line and three counts. Not a dashboard: the
// record is not a business, and a business dashboard would be the most impressive and least
// useful thing that could go here. It is a summons — the index calling the record to
// account for itself, in public, before anybody asks it anything.
//
// It wears Base 1's mark because the mark already exists and already means this room, and
// because a claim made by the machine should be signed by the machine, not by a person it
// borrowed the authority of. There is no name on it, and it says why: it has none to sign
// with. That is the honest signature, and it is worth more than a plausible one.
export default function BaseOneSummons() {
  const faults = useRecordFaults();
  if (!faults || faults.length === 0) return null;

  const total = faults.reduce((sum, f) => sum + f.n, 0);
  // The three that actually need sorting, worst first. A list of seven on a phone is a wall;
  // three is a summons. The rest are one tap away and nothing is hidden by not being on top.
  const worst = faults.filter((f) => f.n > 0).sort((a, b) => b.n - a.n).slice(0, 3);

  return (
    <section className="mb-6 border-y-2 border-record-ink py-3">
      <div className="flex items-center gap-2">
        <MarkBaseOne size={20} className="shrink-0 text-record-ink" />
        <p className="font-mono text-[0.6875rem] font-black uppercase tracking-[0.18em] text-record-ink">
          Base 1 · still open
        </p>
        <span className="ml-auto font-mono text-[0.6875rem] font-black uppercase tracking-[0.14em] text-record-red">
          {total} open
        </span>
      </div>

      <p className="mt-2 font-mono text-[0.75rem] leading-relaxed text-record-ink">
        The record’s own house, counted: what it has not got, read from the entries themselves every time this
        page opens. Nobody typed these numbers, and nothing was left off because it looked bad.
      </p>

      {worst.length > 0 && (
        <ul className="mt-2.5 divide-y divide-record-ink/15 border-t border-record-ink/15">
          {worst.map((fault) => (
            <li key={fault.what}>
              <Link
                to={fault.to}
                className="flex min-h-[44px] items-center gap-2.5 py-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-record-red"
              >
                <span className="w-7 shrink-0 font-display text-[0.9375rem] font-black leading-none text-record-red">
                  {fault.n}
                </span>
                <span className="font-mono text-[0.75rem] font-bold leading-snug text-record-ink underline decoration-record-ink/25 underline-offset-2">
                  {fault.what}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <Link
          to="/ClimateForReview"
          className="inline-flex min-h-[44px] items-center font-mono text-[0.6875rem] font-black uppercase tracking-[0.16em] text-record-ink"
        >
          All of it, counted →
        </Link>
        <p className="font-mono text-[0.6875rem] leading-relaxed text-record-muted">
          No name on this, because there is none to sign with. It is the index, not a person.
        </p>
      </div>
    </section>
  );
}