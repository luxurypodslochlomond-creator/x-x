import React from 'react';
import { KindMark } from '@/components/climate/RoomMarks';

// ── THE LAST SET OF PICTURES BORROWED FROM SOMEWHERE ELSE ──────────────────────
// Brian, 3 December: "all marks coolasfuck and symbols unifies". The four kinds had
// already been given one hand (RoomMarks) and one set of words (kindStamp), and the
// subjects had their own drawn marks (SubjectMark). What was left was the row of
// glyphs a person never thinks of as a mark but reads as one all the same: the little
// sprout, hammer, bin, eye and hand that told you what KIND OF ACTION an entry was.
//
// They came from a general icon set, which means they were drawn by nobody in
// particular for nobody in particular — the exact opposite of the record's own hand.
// On a card they sat two centimetres from a drawn subject mark, so one line of one
// card was carrying two different draughtsmen.
//
// These are the record's own, in the record's own grammar: solid ink masses, one part
// in the record's red, nothing drawn as an object. A cleanup is pieces gathered into
// one whole. Planting is something rising out of the ground. A meeting is two things
// joined by one line. A policy submission is a line going into a body that decides.
// A workshop is a piece being set into a whole. Monitoring is a ring with the red at
// its middle — looking, not an eye.
const FRAME = { viewBox: '0 0 40 40', fill: 'none', 'aria-hidden': 'true' };
const MASS = { fill: 'currentColor', stroke: 'none' };
const ACCENT = { fill: 'var(--room-accent, rgb(var(--record-red)))', stroke: 'none' };

// Cleanup — many pieces, gathered into one mass. The red is the mouth they go in.
function MarkCleanup({ size, className }) {
  return (
    <svg {...FRAME} width={size} height={size} className={className}>
      <rect x="3" y="5" width="5" height="5" {...MASS} />
      <rect x="2" y="17" width="5" height="5" {...MASS} />
      <rect x="3" y="29" width="5" height="5" {...MASS} />
      <rect x="13" y="8" width="25" height="24" {...MASS} />
      <rect x="11" y="8" width="2.6" height="24" {...ACCENT} />
    </svg>
  );
}

// Planting — the ground, and one thing rising out of it. The rising is the red.
function MarkPlanting({ size, className }) {
  return (
    <svg {...FRAME} width={size} height={size} className={className}>
      <rect x="2" y="26" width="36" height="11" {...MASS} />
      <rect x="18.7" y="7" width="2.6" height="19" {...ACCENT} />
    </svg>
  );
}

// Meeting — two masses with one line between them. The line is the red, because the
// line is the whole point: two things that were apart, now saying the same thing.
function MarkMeeting({ size, className }) {
  return (
    <svg {...FRAME} width={size} height={size} className={className}>
      <rect x="4" y="10" width="12" height="20" {...MASS} />
      <rect x="24" y="10" width="12" height="20" {...MASS} />
      <rect x="14" y="17.5" width="12" height="5" {...ACCENT} />
    </svg>
  );
}

// Policy submission — a line going into the body that decides. The line is the red.
function MarkPolicy({ size, className }) {
  return (
    <svg {...FRAME} width={size} height={size} className={className}>
      <rect x="17" y="5" width="21" height="30" {...MASS} />
      <rect x="2" y="17.5" width="17" height="5" {...ACCENT} />
    </svg>
  );
}

// Workshop — a piece being set into a whole. The piece is the red, because it is the
// thing being made and it is not in yet.
function MarkWorkshop({ size, className }) {
  return (
    <svg {...FRAME} width={size} height={size} className={className}>
      <rect x="3" y="15" width="34" height="22" {...MASS} />
      <rect x="16" y="4" width="8" height="8" {...ACCENT} />
    </svg>
  );
}

// Monitoring — a ring, open all the way round, with the red at its middle: watching a
// thing over time. Not an eye, which would be a picture of the instrument.
function MarkMonitoring({ size, className }) {
  return (
    <svg {...FRAME} width={size} height={size} className={className}>
      <circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" strokeWidth="4.5" />
      <rect x="15.5" y="15.5" width="9" height="9" {...ACCENT} />
    </svg>
  );
}

const DRAWN = {
  cleanup: MarkCleanup,
  planting: MarkPlanting,
  meeting: MarkMeeting,
  policy_submission: MarkPolicy,
  workshop: MarkWorkshop,
  monitoring: MarkMonitoring,
};

// An action that names no type wears the action mark itself — the stepped mass — so
// nothing ever falls back to a borrowed glyph again.
export default function ActionTypeMark({ type, size = 16, className = '' }) {
  const Draw = DRAWN[type];
  if (!Draw) return <KindMark kind="action" size={size} className={className} />;
  return <Draw size={size} className={className} />;
}