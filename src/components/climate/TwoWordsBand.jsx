import React from 'react';

// ── TWO WORDS, PRINTED WHERE THEY ARE USED ──────────────────────────────────────
// Brian, 3 December: "I'm confused again with custodian witness checker keeper again bro
// it's not easy for me to understand at all bro." If the man who built the record loses
// the thread, a volunteer meeting it on her first morning certainly will — so the two
// jobs are printed above the queue and on the roll, one line each.
//
// The retired words are not mentioned anywhere on this band. A glossary that explains what
// a word used to be is a glossary that keeps the old word alive, and the whole point of
// this is that there are only ever two names to hold.
//
// It also says the thing a confused reader most needs: that there are no other jobs. Most
// of the worry is looking for a third role that does not exist.
export default function TwoWordsBand({ className = '' }) {
  return (
    <section className={`border-2 border-[#141210]/25 bg-[#efe7d6] px-4 py-4 ${className}`}>
      <p className="text-[9px] font-black font-mono uppercase tracking-[0.26em] text-[#5a5246]">
        Two jobs on this record
      </p>

      <p className="mt-2 text-[14px] font-black leading-snug text-[#141210]">
        Custodian holds the door. Witness holds the honesty.
      </p>

      <dl className="mt-3 space-y-2.5">
        <div>
          <dt className="text-[11px] font-black font-mono uppercase tracking-[0.18em] text-[#b3261e]">
            Custodian
          </dt>
          <dd className="mt-0.5 text-[13px] leading-relaxed text-[#5a5246]" style={{ fontFamily: 'var(--font-reading)' }}>
            Holds the keys: decides what goes on the record, adds people, signs entries.
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-black font-mono uppercase tracking-[0.18em] text-[#1e3a2b]">
            Witness
          </dt>
          <dd className="mt-0.5 text-[13px] leading-relaxed text-[#5a5246]" style={{ fontFamily: 'var(--font-reading)' }}>
            Checks where an entry came from and puts their name under it. No vote, no veto,
            no say in what is true.
          </dd>
        </div>
      </dl>

      <p className="mt-3 border-t border-[#141210]/15 pt-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#5a5246]">
        That is the whole of it · there are no other jobs
      </p>
    </section>
  );
}