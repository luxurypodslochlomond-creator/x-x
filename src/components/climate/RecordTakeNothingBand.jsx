import React from 'react';
import { Link } from 'react-router-dom';
import { MarkSignal, MarkXEqualsX, MarkDoors } from '@/components/climate/RecordFootMarks';

// ── TAKE NOTHING — THE RULE, STANDING IN THE MIDDLE OF THE RECORD ────────────────
// Brian, 9 December: "you sure commons page and the wires and x=x all connected and proper
// flow... it missing something bro... needs to be easy action for activists grassroots and
// entities... not stats on that page."
//
// He is right on both counts. The Wire had no door on the record's own front page at all,
// and x = x was only reachable from the masthead rail — so the three rooms a reader is
// handed (the record, the reporting, the rule) were three separate houses with no street
// between them. And the one thing the whole record is built on was nowhere on the record's
// front page in its own words.
//
// So the rule stands once, here, in the record's hand: not as a promise to be trusted but as
// the arithmetic it is, with the three doors onward beside it. It is set in ink and type and
// three marks — no counts, no figures, no tally. A rule is not a statistic.
//
// ── "TAKE NOTHING" WAS ADDRESSED TO THE WRONG PERSON ────────────────────────────
// Brian, 10 December, twice in one night: "why take nothing not right to me bro… feels
// like wrong message in places bro is it a message?" He is right, and the fault is
// grammatical rather than editorial, which is why it was hard to see.
//
// TAKE NOTHING, set as a headline to a stranger, is an instruction. The reader's ear
// supplies the missing subject: *you* take nothing. So the largest words on the band were
// telling the visitor not to steal, while the paragraph directly under them was about what
// WE do not do — no ads, no paid placement, nothing for sale. The band changed subject
// halfway down, and that is the "wrong message in places" he could feel but not name.
//
// It is also the same fault that took this phrase off the law's page: a demand is ours to
// make and ours to drop, and a demand on the reader is the one thing a record built on
// nobody being above anybody cannot print. So the subject is named now, once, in the
// headline and in the body, and the sentence is no longer an instruction to anyone.
// Nothing has been weakened — "we take nothing" is the stronger claim, because it is about
// us and it can be checked.
export default function RecordTheRuleBand({ onAdd }) {
  return (
    <section
      aria-labelledby="take-nothing-heading"
      className="record-home-rule border-t-4 border-record-red bg-record-ink px-4 py-9 text-record-paper lg:px-10 lg:py-14"
    >
      <p className="font-mono text-[10px] font-black uppercase tracking-[0.2em] text-record-signal">
        The rule under the record
      </p>

      <h2
        id="take-nothing-heading"
        className="mt-2 font-display text-[40px] font-bold uppercase leading-[0.92] tracking-tight text-record-paper lg:text-[64px]"
      >
        We take nothing.
      </h2>

      <p className="mt-4 max-w-[620px] font-body text-[14px] leading-[1.7] text-record-paper/85">
        No ads. No paid placement. No ranking for money. Nothing here is for sale and nobody
        can buy their way onto it. We take nothing from the reader on the way in, and nothing
        from the person who made the work on the way out.
      </p>

      <p className="mt-3 max-w-[620px] font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-record-paper/55">
        For organisers, researchers, artists and the bodies that fund them. Read it, check it, copy it, add to it.
      </p>

      <nav aria-label="Where the record goes next" className="mt-6 grid gap-px border border-record-paper/20 bg-record-paper/20 sm:grid-cols-3">
        <Link
          to="/ClimateWire"
          className="group flex items-start gap-3 bg-record-ink p-4 transition-colors hover:bg-record-paper hover:text-record-ink"
        >
          <MarkSignal size={30} className="shrink-0 text-record-signal group-hover:text-record-ink" />
          <span className="min-w-0">
            <strong className="block font-display text-sm font-bold uppercase leading-tight tracking-wide">The Wire</strong>
            <span className="mt-0.5 block font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-record-paper/55 group-hover:text-record-ink/70">
              What changed, where, and who says so
            </span>
          </span>
        </Link>

        <Link
          to="/XEqualsX"
          className="group flex items-start gap-3 bg-record-ink p-4 transition-colors hover:bg-record-paper hover:text-record-ink"
        >
          <MarkXEqualsX size={30} className="shrink-0 text-record-signal" />
          <span className="min-w-0">
            <strong className="block font-display text-sm font-bold uppercase leading-tight tracking-wide">x = x</strong>
            <span className="mt-0.5 block font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-record-paper/55 group-hover:text-record-ink/70">The arithmetic it rests on</span>
          </span>
        </Link>

        <button
          type="button"
          onClick={onAdd}
          className="group flex items-start gap-3 bg-record-ink p-4 text-left transition-colors hover:bg-record-signal hover:text-record-ink"
        >
          <MarkDoors size={30} className="shrink-0 text-record-signal group-hover:text-record-ink" />
          <span className="min-w-0">
            <strong className="block font-display text-sm font-bold uppercase leading-tight tracking-wide">Put something on</strong>
            <span className="mt-0.5 block font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-record-paper/55 group-hover:text-record-ink/70">A crisis, a solution, an action</span>
          </span>
        </button>
      </nav>
    </section>
  );
}