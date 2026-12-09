import React from 'react';

// ── THREE WORDS, TWO JOBS, PRINTED WHERE THEY ARE USED ──────────────────────────
// Brian, 3 December: "I'm confused again with custodian witness checker keeper again bro
// it's not easy for me to understand at all bro." Then again on 9 December, after the host
// sheet went out: "custodian and witness and host and checker? Need to simplify this."
//
// He is the founder and he could not hold four nouns in his head, so a volunteer meeting
// them on her first morning certainly could not. The band printed only two of them, which
// left the third — the word a host uses about itself — arriving from outside with nothing
// on the record to meet it.
//
// So there are three words now, and only two of them are jobs somebody does here:
//   custodian  holds the keys: decides what goes on the record, signs entries, adds people
//   checker    opens the source, signs what they found. No vote, no veto, no say in what is true
//   host       carries the cost of the record being kept, and has no say in what stands on it
//
// The retired word is not mentioned anywhere on this band. A glossary that explains what a
// word used to be is a glossary that keeps the old word alive, and the whole point of this
// is that there is nothing left to work out.
export default function TwoWordsBand({ className = '' }) {
  return (
    <section className={`border-2 border-[#141210]/25 bg-[#efe7d6] px-4 py-4 ${className}`}>
      <p className="text-[9px] font-black font-mono uppercase tracking-[0.26em] text-[#5a5246]">
        Three words, and two jobs
      </p>

      <p className="mt-2 text-[14px] font-black leading-snug text-[#141210]">
        Custodian holds the door. Checker holds the honesty. A host pays for the room.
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
            Checker
          </dt>
          <dd className="mt-0.5 text-[13px] leading-relaxed text-[#5a5246]" style={{ fontFamily: 'var(--font-reading)' }}>
            Checks where an entry came from and puts their name under it. No vote, no veto,
            no say in what is true.
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-black font-mono uppercase tracking-[0.18em] text-[#5a5246]">
            Host
          </dt>
          <dd className="mt-0.5 text-[13px] leading-relaxed text-[#5a5246]" style={{ fontFamily: 'var(--font-reading)' }}>
            The institution that pays to keep the record online. It carries the cost and
            never gets a say in what stands on it.
          </dd>
        </div>
      </dl>

      <p className="mt-3 border-t border-[#141210]/15 pt-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#5a5246]">
        That is the whole of it · there are no other words
      </p>
    </section>
  );
}