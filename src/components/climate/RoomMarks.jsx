import React from 'react';

// ── FOUR ROOMS, CUT BY THE SAME HAND AS EVERY OTHER MARK ───────────────────────
// Brian, 20 November: "can you look at our complete set of marks symbols please... the ones
// for crises solutions actions and groups dont feel like us bro. have we properly thought
// about why we have them and need them bro."
//
// He was looking at two sets drawn by two different hands. The record's twenty-four door
// marks are PRINTED MASSES: rectangles and blocks, one part in the record's red, drawn to
// survive nineteen pixels on a phone's second row. These four were organic cut shapes —
// a broken rock, a shoot, a waving flag — drawn at fifty-two pixels for the front page.
// Neither set was wrong. They simply were not the same hand, which is exactly the feeling
// of something not being us, and no amount of re-drawing one of them would have fixed it.
//
// WHY THESE FOUR EXIST AT ALL, since he asked. The twenty-four are doors: tap one and you
// go somewhere. These four are not doors — they filter the entries on the page you are
// already standing on. So they are right to look different from a door; a reader who takes
// a filter for a door is disappointed. But different job does not mean different hand.
//
// So they are now built the way the doors are built, and the rule is the doors' rule:
// solid masses, nothing thinner than the mass, no second colour, and exactly one part in
// the record's red — the part that is the point. Nothing here is drawn in a line.
//
// ── SECOND PASS, 24 NOVEMBER: NO PICTURES OF TOOLS ─────────────────────────────
// Brian: "crises and solutions and actions and groups are weird now bro… icons bit cheesy…
// shovel for action is weird." He was right, and the reason is the rule this record already
// set for its twenty-four subject marks: draw the idea, never the object. A spade says
// gardening. A shoot says gardening. Four blocks round a table says a meeting. All three
// are pictures of things, which is exactly what looks like clip art in fifty years.
//
// So the four are one mass, cut four ways, and the cut IS the meaning:
//   crisis   — the mass broken, the break standing open in red.
//   solution — the same mass, the same cut, closed: the break repaired in red. Kintsugi,
//              which is what a solution on this record actually is — not a new object, a
//              mended one, with the repair left visible.
//   action   — the mass stepped up. The ground has moved, and the riser is the red.
//   group    — the same mass in four, stood round a space, the fourth in red.
// Nothing here is a picture of an object. All four are the same ink and the same red.
const FRAME = { viewBox: '0 0 40 40', fill: 'none', 'aria-hidden': 'true' };
const MASS = { fill: 'currentColor', stroke: 'none' };
// ── ONE RED, AS THERE HAS ALWAYS BEEN ──────────────────────────────────────────
// One part of each mark is the record's red: the part that is the point. Four rooms in
// four hues was the fault — "colour weird now bro" — because a row of four colours is a
// legend for a chart, and this record has one red. A room may still hand a pigment down
// where a dark ground needs one (the night plate does, at fourteen pixels), and that is
// the only place the accent is ever anything but red.
const ACCENT = { fill: 'var(--room-accent, rgb(var(--record-red)))', stroke: 'none' };

// Crises — the ground, broken, the record's red standing in the gap. What is at risk.
export function RoomMarkCrisis({ size = 40, className = '' }) {
  return (
    <svg {...FRAME} width={size} height={size} className={className}>
      <rect x="3" y="17" width="13" height="19" {...MASS} />
      <rect x="24" y="19" width="13" height="17" {...MASS} />
      <path d="M16 17 H24 L26 36 H14 Z" {...ACCENT} />
    </svg>
  );
}

// Solutions — the same mass as the crisis, the same cut, closed. The break is repaired in
// the record's red and the repair is left showing, because a solution here is never a clean
// new thing: it is the same ground, mended, and the mending is what the record is pointing
// at. Read the two together and the argument is the pair: one open, one closed.
//
// ── THE SECOND STITCH ─────────────────────────────────────────────────────────
// Brian, 3 December: "why solutions single source or any source not have right coolasfuck
// mark symbol and intelligence beyond myself?" The record already knows the difference —
// verification.js has held it all along, and the entry's own page prints it — but the mark
// did not carry it, so a claim resting on one origin wore exactly the same picture as one
// two independent origins agree on. That is the one thing this record must never do.
// A mend made by two hands is drawn as two stitches in the same break, and it is drawn only
// where a second origin is actually named on the entry. Everything else keeps the one stitch.
export function RoomMarkSolution({ size = 40, className = '', second = false }) {
  return (
    <svg {...FRAME} width={size} height={size} className={className}>
      <rect x="3" y="17" width="34" height="19" {...MASS} />
      {second ? (
        <>
          <path d="M17.6 17 H19.4 L19.6 36 H16.9 Z" {...ACCENT} />
          <path d="M20.9 17 H22.4 L23.1 36 H20.4 Z" {...ACCENT} />
        </>
      ) : (
        <path d="M18.4 17 H21.6 L22.4 36 H17.6 Z" {...ACCENT} />
      )}
    </svg>
  );
}

// Actions — the mass stepped up. Not a spade, not a flag, not a hand: the ground has moved,
// and the riser between the two levels is the red. A deed is a change of level — something
// that was not true before and is true now — which is what this record means by an action,
// and it is the one idea here that needs no object at all.
export function RoomMarkAction({ size = 40, className = '' }) {
  return (
    <svg {...FRAME} width={size} height={size} className={className}>
      <rect x="3" y="24" width="16" height="12" {...MASS} />
      <rect x="22" y="10" width="15" height="14" {...MASS} />
      <rect x="19" y="10" width="3" height="26" {...ACCENT} />
    </svg>
  );
}

// Groups — the mass multiplied and gathered, one of them the record's red.
//
// Third drawing of this mark, 3 December, because Brian asked the question that matters:
// "why groups feel not coolasfuck alive bro?" The second drawing was a mass with a room cut
// out of it — the only mark of the four that was a frame, and a frame is furniture: an empty
// box waiting to be filled reads as a window, a screen, a placeholder. Nothing gathers in a
// box. A gathering is masses standing near each other, which is what this draws now: four
// unequal masses, off the grid, one of them in the record's red and standing among the
// others rather than alone in a hole. Unequal on purpose — four equal panes are the Explore
// door's own picture, and no mark may be mistakable for another at one glance.
export function RoomMarkGroups({ size = 40, className = '' }) {
  return (
    <svg {...FRAME} width={size} height={size} className={className}>
      <rect x="2" y="6" width="16" height="14" {...MASS} />
      <rect x="21" y="2" width="17" height="15" {...MASS} />
      <rect x="2" y="23" width="13" height="15" {...MASS} />
      <rect x="18" y="20" width="20" height="18" {...ACCENT} />
    </svg>
  );
}

// ── THE FIFTH MARK, FOR A KIND THE RECORD CANNOT NAME ─────────────────────────
// Brian, 3 December: "yes please honesty coolasfuck always". Until now an entry whose kind
// was not one of the four was drawn as an ACTION — the fallback in the lookup below — so a
// mistyped or half-written kind read to a reader as a deed somebody had done. That is the
// record making a claim it was never given.
//
// So the fallback is now its own mark, and it says only what is true: one mass, and a red
// mass standing off it, unassigned. It is the same idea as the subject mark for a thing not
// yet placed, drawn in this vocabulary, and it is deliberately unlike all four rooms — a
// reader who sees it knows the record has not placed this entry, rather than being told
// something nobody said.
export function RoomMarkUnplaced({ size = 40, className = '' }) {
  return (
    <svg {...FRAME} width={size} height={size} className={className}>
      <rect x="3" y="19" width="20" height="16" {...MASS} />
      <rect x="27" y="5" width="10" height="10" {...ACCENT} />
    </svg>
  );
}

// ── ONE HAND, IN EVERY ROOM ────────────────────────────────────────────────────
// Brian, 3 December: "why our marks change across crisis etc bro need to be unified".
//
// He was looking at three hands drawing one set of ideas. These four marks are the record's
// own. The Wire's kind filter was drawing a warning triangle, a flag and a sprout borrowed
// from a general icon set. The teaching game was drawing a cracked disc, a shoot and an
// arrow. Same four meanings, three drawings — so a reader moving from the record to the
// Wire to the game had to learn the pictures again in every room, which is the quietest
// way a record stops feeling like one thing.
//
// This is the only lookup now. Everything that names a kind of entry draws from here: the
// rooms, the filters, the definitions, the cards in the game, the doors in the game. A
// crisis is the same broken mass wherever it is met, and a solution is the same mended one.
const DRAWN = {
  crisis: RoomMarkCrisis,
  solution: RoomMarkSolution,
  action: RoomMarkAction,
  group: RoomMarkGroups,
  unplaced: RoomMarkUnplaced,
};

// The stored ids are never being renamed — they sit in the records, the filters and every
// entry people have already sent in — so they are translated here instead, once, rather
// than each screen inventing a second vocabulary for the same four things.
const SAME_IDEA = {
  climate_crisis: 'crisis',
  emergency: 'crisis',
  problem: 'crisis',
  milestone: 'solution',
  fix: 'solution',
  actions: 'action',
  initiative: 'action',
  groups: 'group',
  gatherings: 'group',
};

export function KindMark({ kind, size = 40, className = '', second = false }) {
  // A kind the record cannot name is drawn as unplaced, never as an action: the fallback is
  // a statement, and the only statement this record may make about an entry is what it knows.
  const Mark = DRAWN[SAME_IDEA[kind] || kind] || RoomMarkUnplaced;
  return <Mark size={size} className={className} second={second} />;
}