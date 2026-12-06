import React from 'react';
import LivingRoomMark from '@/components/climate/music/LivingRoomMark';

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
// ── AND IT MUST NOT SAY THE ROOM IS EMPTY WHEN IT IS NOT ────────────────────────
// "Nothing on the wall yet" was printed whether the record held nothing or held twenty
// masters waiting for a person to hear them. Those are different rooms, and telling a
// musician his piece is not here when it is here, held, is the one thing this page
// cannot do. The count is a count and never a list: nothing held is named before it
// stands, because being named here is what standing means.
const PROMISES = [
  { head: 'Free', line: 'to hear, always' },
  { head: 'Whole', line: 'the master, untouched' },
  { head: 'Yours', line: 'your name stays on it' },
];

export default function RoomWaiting({ waiting = 0 }) {
  const held = waiting > 0;

  return (
    <section className="border-2 border-[#141210] bg-[#141210] text-[#efe7d6]">
      <div className="px-4 py-6 sm:px-6">
        <p className="flex items-center gap-1.5 text-[10px] font-black font-mono uppercase tracking-[0.24em] text-[#e2602a]">
          <LivingRoomMark size={13} tone="signal" /> The room is open
        </p>

        <p className="mt-3 text-[22px] font-black font-mono uppercase leading-[1.12]">
          {held
            ? `${waiting} ${waiting === 1 ? 'master is' : 'masters are'} here, waiting to be heard.`
            : 'Nothing on the wall yet.'}
        </p>

        <p className="mt-2 text-[12px] font-mono leading-relaxed text-[#efe7d6]/70">
          {held
            ? 'Every piece is heard by a person before it stands here. Nothing has been deleted, cut or turned away — they sit on the record whole, in the order they were given, until someone has listened.'
            : 'A master arrives here whole. Nothing is converted, cut or re-encoded to make it play, and nothing is counted while it does.'}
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
          {held
            ? 'No plays counted. No cut taken. No one can buy a place beside you. Nothing here is ranked, and no piece is worth more than another for having been played more.'
            : 'No plays counted. No cut taken. No one can buy a place beside you. The first name on this wall is going to be somebody\u2019s — it may as well be the one who got here first.'}
        </p>

        {/* ── WHY AN EMPTY ROOM IS NOT A BROKEN ROOM ────────────────────────────
            Brian, 6 December, listening to Laurie Anderson talk about impermanence:
            "what does she mean bro?" — that everything ends, and that the ending is the
            reason to pay attention rather than the reason not to. A room that has to be
            full to feel alive is a room selling something. This one can stand empty and
            say so, because what goes on it was given and will pass like everything else.
            One line, at the foot, so the room is waiting rather than missing. */}
        <p className="mt-3 text-[11px] font-mono leading-relaxed text-[#efe7d6]/45">
          Nothing here is kept forever. A master passes like everything else — which is the
          whole reason to listen to it now, while it is here.
        </p>
      </div>
    </section>
  );
}