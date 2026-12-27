import React from 'react';

// Roadrunner's own marks. Drawn by hand in one language — a single line weight,
// rounded ends, nothing borrowed from an icon set — so the nav reads as a set of
// signs painted on a cab rather than a menu of generic pictures.

const base = {
  fill: 'none',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  strokeWidth: 1.6,
};

export function BookMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <rect x="4" y="4.5" width="16" height="16.5" rx="2" />
      <path d="M9 4.5v2h6v-2" />
      <path d="M8 11h8M8 14.5h8M8 18h5" />
    </svg>
  );
}

export function PaperMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <path d="M6 3.5h8l4 4v13H6z" />
      <path d="M14 3.5v4h4" />
      <path d="M9 8.5h2M9 12h6M9 15.5h6" />
    </svg>
  );
}

export function LoadMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <rect x="3.5" y="7" width="17" height="13" rx="1.5" />
      <path d="M12 7v13M3.5 12.5h17" />
    </svg>
  );
}

export function RoadMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <path d="M8 21L10.6 3h2.8L16 21" />
      <path d="M12 5.5v2M12 9.5v3M12 15v3.5" />
    </svg>
  );
}

// A drawer, not a folder: what the book keeps is filed away in something with a handle
// on it, and the handle is the whole point — a record you cannot pull out is not a record.
export function ArchiveMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <rect x="3.5" y="4" width="17" height="6" rx="1.2" />
      <path d="M5 10v9.5h14V10" />
      <path d="M9.5 13.5h5" />
    </svg>
  );
}

export function ClipMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <path d="M16.5 7.5l-6.8 6.8a2.3 2.3 0 003.2 3.2l7-7a4 4 0 00-5.6-5.6l-7.6 7.6a5.6 5.6 0 007.9 7.9l4.4-4.4" />
    </svg>
  );
}

// ── THE MARKS THAT SAY A THING IN WORDS ───────────────────────────────────────
// The conditions were explained with big lit numerals — 01, 02, 03 — which is a form
// telling you where you are in a list. A yard does not number its notices; it hangs a
// picture of the thing on the nail. So each of the ten now has a drawn mark of its own,
// in the same single weight as the rest: a lock for what is yours, a pencil for a rate
// that moved, a cracked plate for software that can break.
export function LockMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <path d="M8 10.5V8a4 4 0 018 0v2.5" />
      <rect x="5.5" y="10.5" width="13" height="9" rx="1.5" />
      <path d="M12 14v2" />
    </svg>
  );
}

export function PencilMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <path d="M15.5 4.5l4 4L9 19l-4.5 1 1-4.5z" />
      <path d="M13 7l4 4" />
      <path d="M4 22h16" />
    </svg>
  );
}

export function PercentMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <circle cx="8" cy="8" r="2.3" />
      <circle cx="16" cy="16" r="2.3" />
      <path d="M18.5 5.5L5.5 18.5" />
    </svg>
  );
}

// A plate with bolts in it — your own trading name, fixed to your own paperwork.
export function PlateMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <rect x="3.5" y="6.5" width="17" height="11" rx="1.5" />
      <path d="M7 12h10" />
      <path d="M6 6.5V4.5M18 6.5V4.5" />
    </svg>
  );
}

export function CrackMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <rect x="4" y="4.5" width="16" height="15" rx="1.5" />
      <path d="M13 4.5l-2.5 4.5 3.5 2.5-2.5 4 1.5 3.5" />
    </svg>
  );
}

// ── THE MARKS THAT WERE STILL SOMEBODY ELSE'S ─────────────────────────────────
// The papers row was drawn with a camera and a document from an icon set, and a borrowed
// camera looks like every other camera on every other form. These are the same hand as the
// rest of the cab: one weight, rounded ends, nothing filled in. A photograph is a box with
// an eye in it; an office file is a folder with the tab you pull it out by; the skip is the
// skip, because that is where a line that never ran belongs.
export function CameraMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <rect x="3.5" y="8" width="17" height="11" rx="2" />
      <path d="M8.5 8l1.4-2.4h4.2L15.5 8" />
      <circle cx="12" cy="13.5" r="3.2" />
    </svg>
  );
}

export function OfficeMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <path d="M3.5 7.5A1.5 1.5 0 015 6h4l2 2.5h8a1.5 1.5 0 011.5 1.5v8.5A1.5 1.5 0 0119 20H5a1.5 1.5 0 01-1.5-1.5z" />
      <path d="M9 13.5h6" />
    </svg>
  );
}

export function MicMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <rect x="9" y="2.8" width="6" height="10" rx="3" />
      <path d="M5.5 11a6.5 6.5 0 0013 0" />
      <path d="M12 17.5V21M8.5 21h7" />
    </svg>
  );
}

export function PlusMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <path d="M12 5.5v13M5.5 12h13" />
    </svg>
  );
}

export function PasteMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <rect x="5.5" y="5" width="13" height="16" rx="1.5" />
      <path d="M9.5 5V3.2h5V5" />
      <path d="M9 11h6M9 14.5h6" />
    </svg>
  );
}

// A skip, not a bin: what comes off the ticket is carted away, and the slats are the way
// you know it is a skip and not a waste-paper basket.
export function SkipMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <path d="M3.5 8.5h17" />
      <path d="M6 8.5l1.6 11h8.8L18 8.5" />
      <path d="M9.5 11.5v5M14.5 11.5v5" />
    </svg>
  );
}

// A gate, not a share arrow: the way out of the yard is a gate you drive through, and a
// gate is a thing a man recognises before he reads the word under it.
export function GateMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <path d="M4 20V7a3 3 0 013-3h10a3 3 0 013 3v13" />
      <path d="M2.5 20h19" />
      <path d="M9 20v-7.5h6V20" />
      <path d="M12 12.5v3" />
    </svg>
  );
}

// A card with a stamp corner: what leaves the book is a piece of paper somebody can keep,
// not a share arrow.
export function ShareMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <rect x="3.5" y="6" width="17" height="12" rx="1.5" />
      <path d="M14.5 6v4.5H20.5" />
      <path d="M7 12.5h5M7 15.5h3.5" />
    </svg>
  );
}

// ── THE MOTOR, AND THE THING IT PULLS ─────────────────────────────────────────
// The wagon page was a list of plates with a borrowed chevron on every row — a settings
// menu with a lorry painted on the masthead. These are the two shapes a man already knows
// from the yard: a unit is a cab on a chassis, a trailer is a box on a pin. Same hand as
// every other mark here — one weight, round ends, nothing filled in.
export function UnitMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <path d="M2.5 6.5h9v8h-9z" />
      <path d="M11.5 9h3.2l2.3 3v2.5h-5.5z" />
      <path d="M2.5 14.5h15" />
      <circle cx="6" cy="17.5" r="2" />
      <circle cx="15" cy="17.5" r="2" />
    </svg>
  );
}

export function TrailerMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <path d="M3.5 6.5h15v8h-15z" />
      <path d="M18.5 10.5h2v4" />
      <path d="M6.5 14.5v2.5M15.5 14.5v2.5" />
      <circle cx="9" cy="17.5" r="1.7" />
      <circle cx="13" cy="17.5" r="1.7" />
    </svg>
  );
}

// The way on. A road going up and to the right, drawn rather than a chevron borrowed from
// a settings menu — because every row that opens something in this book should open it in
// the book's own hand.
export function WayMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <path d="M4 19.5c5-1.5 7-5 7.5-9.5" />
      <path d="M8.5 7.5L11.5 4l3 3.5" />
    </svg>
  );
}