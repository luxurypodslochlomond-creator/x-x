import React from 'react';

// The rule closes the Commons. Navigation stays in the masthead;
// contribution forms have one dedicated area near the top of the page.
export default function RecordTheRuleBand() {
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

    </section>
  );
}