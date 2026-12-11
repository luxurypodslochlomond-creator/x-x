import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MarkXEqualsX } from '@/components/climate/RecordFootMarks';

// ── THE ORDER OF THINGS HERE ──────────────────────────────────────────────────
// Brian, 11 December: "is x = x underneath the commons bro… the commons page opens to
// all of us, some kind of intelligence order that will resonate with the planet."
//
// It is a fair question and the page had never answered it. The three names are not
// three products on a shelf: they are a ladder, and a reader deciding whether to trust
// this record deserves to be told which rung holds which. The planet first, because
// every claim answers to it. Then all of us, because the Commons is people and not an
// institution. Then the record, which is the work. And under the three of them, x = x:
// not a room, not a law, the one thing we agree to before we start.
//
// No ground of its own. It is four lines on the page's own paper with hairlines between
// them, because the order is the argument and a panel would make it look like a badge.
const ORDER = [
  { n: '01', name: 'The planet', line: 'What every claim on this record answers to. Not a stakeholder — the client.' },
  { n: '02', name: 'All of us', line: 'The Commons: anyone who reads, adds or checks. You do not need an institution to belong.' },
  { n: '03', name: 'The record', line: 'What we share — crises, solutions, actions, reporting, drawings, music. Sourced, and corrected in the open.' },
];

export default function RecordOrderBand() {
  return (
    <section className="record-order record-defer border-t-[3px] border-record-mark px-4 py-9 lg:px-10 lg:py-12">
      <h2 className="font-display text-[27px] font-bold uppercase leading-tight text-record-red lg:text-[38px]">
        The order of things here
      </h2>
      <p className="mt-2 max-w-[54ch] font-body text-[14.5px] leading-relaxed text-record-ink/85">
        Four rungs, and they do not move. A record is worth reading only if it says out loud what sits above what.
      </p>

      <ol className="mt-6 border-t border-record-ink/25">
        {ORDER.map((r) => (
          <li
            key={r.n}
            className="grid grid-cols-[2.4rem_minmax(0,1fr)] items-baseline gap-x-3 border-b border-record-ink/20 py-3.5"
          >
            <span className="font-mono text-[10px] tracking-[0.16em] text-record-muted">{r.n}</span>
            <div>
              <h3 className="font-display text-[19px] font-bold uppercase leading-tight text-record-ink">{r.name}</h3>
              <p className="mt-1 max-w-[52ch] font-body text-[14px] leading-relaxed text-record-ink/85">{r.line}</p>
            </div>
          </li>
        ))}
      </ol>

      {/* ── AND THE RUNG UNDER THE THREE ──────────────────────────────────────────
          x = x is not beneath the Commons as a page sits beneath a menu. It is beneath
          all of it: the thing agreed before anybody writes a line. The door is here so a
          reader who has just understood the order can go and read what the mark asks. */}
      <Link
        to="/XEqualsX"
        className="group grid grid-cols-[2.4rem_minmax(0,1fr)_auto] items-baseline gap-x-3 py-4 text-record-mark transition-colors hover:text-record-red"
      >
        <span className="font-mono text-[10px] tracking-[0.16em] text-record-muted">04</span>
        <div>
          <h3 className="flex items-center gap-2 font-display text-[19px] font-bold uppercase leading-tight">
            <MarkXEqualsX size={26} /> x = x
          </h3>
          <p className="mt-1 max-w-[52ch] font-body text-[14px] leading-relaxed text-record-ink/85">
            The ground under the three: equal dignity, accountable claims. A mark we agree to — not a law anybody imposes.
          </p>
        </div>
        <ArrowRight className="h-4 w-4 self-center transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </Link>
    </section>
  );
}