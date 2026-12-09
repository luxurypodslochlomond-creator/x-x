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
//
// ── AND IT SAID IT FIVE TIMES ───────────────────────────────────────────────────
// Brian, 9 December: "why the sound not feel or look coolasfuck to me bri". Standing in
// the room, what he met was not a lack of taste but a lack of air: a headline, then a
// paragraph explaining the headline, then three promise cells, then two more paragraphs
// saying what the cells had just said, all in 11px mono on a 393px screen. Four blocks of
// the same claim is not emphasis, it is a leaflet — and a leaflet is the one thing a room
// where nobody is charged at the door must never look like.
//
// So it is four things now, each saying something the others do not: what the room is,
// the one rule that makes it trustworthy, the three promises as marks rather than prose,
// and one line about why an empty room is not a broken one. The count of what is held is
// no longer here — the artwork above carries it, once, where a reader is actually looking.
const PROMISES = [
  { head: 'Free', line: 'to hear, always' },
  { head: 'Whole', line: 'the master, untouched' },
  { head: 'Yours', line: 'your name stays on it' },
];

export default function RoomWaiting({ waiting = 0 }) {
  const held = waiting > 0;

  return (
    <section className="border-2 border-[#141210] bg-[#141210] text-[#efe7d6]">
      <div className="px-4 py-6 sm:px-6 sm:py-7">
        <p className="flex items-center gap-1.5 text-[10px] font-black font-mono uppercase tracking-[0.24em] text-[#e2602a]">
          <LivingRoomMark size={13} tone="signal" /> The room is open
        </p>

        {/* The one rule the whole room rests on, at the size it deserves. It is the reason
            a musician can hand over a master without a contract, so it is the headline
            rather than a footnote under a count. */}
        <h2
          className="mt-4 text-[clamp(27px,7.6vw,42px)] font-black uppercase leading-[1.02] tracking-[-0.03em] text-[#efe7d6]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {held ? (
            <>Every piece is heard<br className="hidden sm:block" /> by a person before it stands here.</>
          ) : (
            'Nothing on the wall yet.'
          )}
        </h2>

        <p className="mt-3 max-w-[46ch] text-[12px] font-mono leading-relaxed text-[#efe7d6]/70">
          {held
            ? 'Nothing has been deleted, cut or turned away. They sit on the record whole, in the order they were given.'
            : 'A master arrives here whole. Nothing is converted, cut or re-encoded to make it play.'}
        </p>

        <div className="mt-5 grid grid-cols-3 gap-px border border-[#efe7d6]/20 bg-[#efe7d6]/20">
          {PROMISES.map((p) => (
            <div key={p.head} className="bg-[#141210] px-2 py-3">
              <p className="text-[11px] font-black font-mono uppercase tracking-[0.12em] text-[#efe7d6]">{p.head}</p>
              <p className="mt-1 text-[9px] font-mono leading-snug text-[#efe7d6]/55">{p.line}</p>
            </div>
          ))}
        </div>

        {/* ── WHY AN EMPTY ROOM IS NOT A BROKEN ROOM ────────────────────────────
            Brian, 6 December, listening to Laurie Anderson talk about impermanence:
            "what does she mean bro?" — that everything ends, and that the ending is the
            reason to pay attention rather than the reason not to. A room that has to be
            full to feel alive is a room selling something. This one can stand empty and
            say so, because what goes on it was given and will pass like everything else.
            One line, at the foot, so the room is waiting rather than missing. */}
        <p className="mt-4 border-t border-[#efe7d6]/15 pt-3 text-[11px] font-mono leading-relaxed text-[#efe7d6]/45">
          Nothing here is kept forever. A master passes like everything else — which is the
          whole reason to listen to it now, while it is here.
        </p>
      </div>
    </section>
  );
}