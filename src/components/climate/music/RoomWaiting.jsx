import React from 'react';
import COOLASFUCKTuningFork from '@/components/shared/COOLASFUCKTuningFork';

// ── THE ROOM BEFORE THE FIRST MASTER ────────────────────────────────────────────
// Brian, 30 November 2026: "be good if music room could be coolasfuck for the upload…
// just want him to feel it so can get moving and believe future is free."
//
// The room was drawing nothing at all when no piece was standing — a gap between the
// hold note and the terms, which reads as a page that has failed rather than a room that
// is waiting. A musician arriving at it should not meet an absence. They should meet the
// terms of the place, in the place's own hand, and understand in one look that nothing
// here costs them anything: no plays counted, no cut taken, no place for sale.
//
// Nothing on this plate is about any one artist. It is the room saying what it is.
const PROMISES = [
  { head: 'Free', line: 'to hear, always' },
  { head: 'Whole', line: 'the master, untouched' },
  { head: 'Yours', line: 'your name stays on it' },
];

export default function RoomWaiting() {
  return (
    <section className="border-2 border-[#141210] bg-[#141210] text-[#efe7d6]">
      <div className="px-4 py-6 sm:px-6">
        <p className="flex items-center gap-1.5 text-[10px] font-black font-mono uppercase tracking-[0.24em] text-[#e2602a]">
          <COOLASFUCKTuningFork size={12} tone="signal" /> The room is open
        </p>

        <p className="mt-3 text-[22px] font-black font-mono uppercase leading-[1.12]">
          Nothing on the wall yet.
        </p>

        <p className="mt-2 text-[12px] font-mono leading-relaxed text-[#efe7d6]/70">
          A master arrives here whole. Nothing is converted, cut or re-encoded to make it
          play, and nothing is counted while it does.
        </p>

        <div className="mt-4 grid grid-cols-3 gap-px border border-[#efe7d6]/20 bg-[#efe7d6]/20">
          {PROMISES.map((p) => (
            <div key={p.head} className="bg-[#141210] px-2 py-3">
              <p className="text-[11px] font-black font-mono uppercase tracking-[0.12em] text-[#efe7d6]">{p.head}</p>
              <p className="mt-1 text-[9px] font-mono leading-snug text-[#efe7d6]/55">{p.line}</p>
            </div>
          ))}
        </div>

        <p className="mt-4 border-t border-[#efe7d6]/15 pt-3 text-[11px] font-mono leading-relaxed text-[#efe7d6]/60">
          No plays counted. No cut taken. No one can buy a place beside you.
          The first name on this wall is going to be somebody&rsquo;s — it may as well be
          the one who got here first.
        </p>
      </div>
    </section>
  );
}