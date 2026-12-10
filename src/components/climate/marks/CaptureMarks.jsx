import React from 'react';

// ── THE CAPTURE MARKS ─────────────────────────────────────────────────────────
// Brian, 10 December: "you stole the camera icon coolasfuck — can't we have our own
// coolasfuck for film camera etc, or is that bullshit bro."
//
// It was not bullshit, and it was the sharpest note of the night. The camera on that
// plate was a stock outline glyph borrowed from a library: a thin drawing of an object,
// the same shape as every other app's camera, sitting inside a record where every other
// mark is a solid mass with exactly one part in the red. Two hands on one page — and the
// borrowed one is the one a person feels without being able to name it. He named it.
//
// So these are built the way the four rooms are built, and the rule is the rooms' rule:
// solid masses, nothing thinner than the mass, no second colour, and exactly one part in
// the record's red — the part that is the point.
//
// ── AND THEY ARE A PAIR, BECAUSE THE CHOICE IS THE MEANING ────────────────────
// A person standing in front of a thing is not choosing between two gadgets. They are
// choosing between a still and a moving picture, and the record has always said the two
// are different promises: a photograph shows what a thing looked like, a film shows what
// it did. So both are cut from the same frame and the same body, and only the red differs:
//
//   photograph — the frame held still, the red at its heart, the thing looked at.
//   film       — the same frame, the red running through it: the same thing, moving.
//
// Read them together and the difference is the argument, exactly as the crisis and the
// solution are read together. Nothing here is drawn in a line, and nothing here is a
// picture of a gadget for its own sake.
const FRAME = { viewBox: '0 0 40 40', fill: 'none', 'aria-hidden': 'true' };
const MASS = { fill: 'currentColor', stroke: 'none' };
const ACCENT = { fill: 'var(--capture-accent, rgb(var(--record-red)))', stroke: 'none' };

// Photograph — the frame, the body, and the red at the centre: what the shutter lets in.
export function MarkPhoto({ size = 40, className = '' }) {
  return (
    <svg {...FRAME} width={size} height={size} className={className}>
      <rect x="15" y="6" width="10" height="6" {...MASS} />
      <rect x="4" y="11" width="32" height="21" {...MASS} />
      <circle cx="20" cy="21.5" r="5" {...ACCENT} />
    </svg>
  );
}

// Film — the same frame and the same body, and the red running: the same thing, moving.
export function MarkFilm({ size = 40, className = '' }) {
  return (
    <svg {...FRAME} width={size} height={size} className={className}>
      <rect x="15" y="6" width="10" height="6" {...MASS} />
      <rect x="4" y="11" width="32" height="21" {...MASS} />
      <path d="M17.2 16.8 L26.4 21.5 L17.2 26.2 Z" {...ACCENT} />
    </svg>
  );
}

// Clear — the one mark here with no red in it, because removing a picture is not the
// point of anything. A mass, crossed.
export function MarkClear({ size = 40, className = '' }) {
  return (
    <svg {...FRAME} width={size} height={size} className={className}>
      <path d="M18 9h4v9h9v4h-9v9h-4v-9H9v-4h9z" {...MASS} />
    </svg>
  );
}