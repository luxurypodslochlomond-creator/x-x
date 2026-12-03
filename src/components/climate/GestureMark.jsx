import React from 'react';

// ── SEVEN GESTURES, SEVEN DRAWINGS ────────────────────────────────────────────
// Brian, 3 December: "why small gestures and groups not feel coolasfuck and connected beyond
// any bullshit intelligence bro and for right reasons?"
//
// The band's words had already been fixed once — the leaflet voice was replaced with one
// line that catches somebody and one paragraph that tells them the first move. What was
// still wrong was that the seven gestures had no drawings. Every other thing on this record
// has a mark: the subjects, the rooms, the doors, the kinds. The seven smallest things a
// person can actually do were the only part of the page with nothing to recognise them by,
// so they read as a list of settings rather than as seven things you could pick up.
//
// So each one is drawn in the same hand as the subject marks: solid ink, one red part. The
// red is never decoration — it is the part that matters. The eye of the needle, the two
// knobs of the cupboard you already own, the second footprint, the wheels, the steam off
// the pan, the one bar left on the battery, and the person you taught. Seven drawings, no
// icon library, nothing borrowed.
//
// They are stroke drawings rather than filled shapes on purpose: a gesture is a movement,
// not an object, and an outline reads as something about to happen.
const MARKS = {
  // A needle, its eye, and the thread already pulled through.
  'repairing-knitwear': <>
    <path d="M12 29 L30 11" />
    <path d="M14 27 C 9 31, 18 34, 12 38" />
    <circle cx="14" cy="27" r="2.1" className="text-record-mark" />
  </>,
  // The cupboard you already have: two doors, two knobs.
  'buying-less': <>
    <path d="M12 13.5 h16 v18.5 h-16 z" />
    <path d="M20 13.5 v18.5" />
    <circle cx="17.6" cy="23" r="1.2" className="text-record-mark" />
    <circle cx="22.4" cy="23" r="1.2" className="text-record-mark" />
  </>,
  // Two footprints, one of them the one you are about to make.
  walking: <>
    <ellipse cx="14.6" cy="15.4" rx="3.5" ry="5.4" transform="rotate(-14 14.6 15.4)" />
    <ellipse cx="25.4" cy="26.6" rx="3.5" ry="5.4" transform="rotate(-14 25.4 26.6)" className="text-record-mark" />
  </>,
  // A bus: body, the line of its windows, two wheels.
  'mass-transportation': <>
    <path d="M11 12.5 h18 v13.5 h-18 z" />
    <path d="M11 19.5 h18" />
    <circle cx="15.6" cy="28.6" r="2.1" className="text-record-mark" />
    <circle cx="24.4" cy="28.6" r="2.1" className="text-record-mark" />
  </>,
  // A pan with something still steaming in it.
  'not-wasting-food': <>
    <path d="M8.5 21.5 h23 a11.5 11.5 0 0 1 -23 0" />
    <path d="M16.4 10.6 c0 2.1 2 2.1 2 4.2" className="text-record-mark" />
    <path d="M21.6 10.6 c0 2.1 2 2.1 2 4.2" className="text-record-mark" />
  </>,
  // The battery, with one bar left in it.
  'low-power-mode': <>
    <path d="M10 15 h18 v11 h-18 z" />
    <path d="M31 18.6 v3.8" />
    <path d="M13.4 20.5 h3.6" className="text-record-mark" />
  </>,
  // One person, and the one they told.
  'teach-it-once': <>
    <circle cx="13.6" cy="14.6" r="4.1" />
    <path d="M6.6 29.4 a7 7 0 0 1 14 0" />
    <circle cx="26.6" cy="17" r="3.3" className="text-record-mark" />
    <path d="M21.6 29.4 a6 6 0 0 1 11 0" className="text-record-mark" />
  </>,
};

export default function GestureMark({ slug, size = 30, className = '' }) {
  const mark = MARKS[slug] || MARKS['teach-it-once'];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`text-record-ink ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      {mark}
    </svg>
  );
}