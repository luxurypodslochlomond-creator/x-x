import React from 'react';
import { Link } from 'react-router-dom';
import useRecordFaults from '@/hooks/useRecordFaults';

// ── THE RECORD'S OWN LIST OF WHAT IS WRONG WITH IT ────────────────────────────
// The count itself lives in useRecordFaults, because Base 1's room prints the same number
// in one line. This is the full reading: every fault, and why it is one.
export default function RecordFaults() {
  const faults = useRecordFaults();

  if (!faults) return null;

  const total = faults.reduce((sum, f) => sum + f.n, 0);

  return (
    <section className="mt-8 border-2 border-record-ink">
      <div className="border-b-2 border-record-ink px-4 py-3">
        <p className="font-mono text-[9px] font-black uppercase tracking-[0.18em] text-record-muted">
          The faults, counted
        </p>
        <p className="mt-1 font-mono text-[13px] font-bold leading-snug text-record-ink">
          This is the record’s own list of what is wrong with it.
        </p>
      </div>

      <div className="flex items-baseline gap-3 border-b border-record-ink/15 px-4 py-3">
        <p className="font-display text-[34px] font-black leading-none text-record-red">{total}</p>
        <p className="font-mono text-[11px] leading-snug text-record-ink">
          things wrong with the record today, counted from the entries themselves. It is the page we would most like to be empty.
        </p>
      </div>

      <div className="divide-y divide-record-ink/15">
        {faults.map((fault) => (
          <Link
            key={fault.what}
            to={fault.to}
            className="flex gap-3 px-4 py-2.5 hover:bg-record-ink/[0.045] focus-visible:outline focus-visible:outline-2 focus-visible:outline-record-red"
          >
            <span
              className={`w-10 flex-shrink-0 font-display text-[19px] font-black leading-tight ${fault.n > 0 ? 'text-record-red' : 'text-record-muted'}`}
            >
              {fault.n}
            </span>
            <span className="min-w-0">
              <span className="block font-mono text-[11.5px] font-bold leading-snug text-record-ink">
                {fault.n === 0 ? 'nothing ' : ''}
                {fault.what}
              </span>
              <span className="mt-0.5 block font-mono text-[9.5px] leading-relaxed text-record-muted">
                {fault.why}
              </span>
            </span>
          </Link>
        ))}
      </div>

      <p className="border-t border-record-ink/15 px-4 py-3 font-mono text-[9.5px] leading-relaxed text-record-muted">
        Nothing on this list is hidden anywhere else, and nothing was left off it because it looked bad.
        Every count opens the room where the entries themselves are printed, so a reader can check the
        number instead of taking it.
      </p>
    </section>
  );
}