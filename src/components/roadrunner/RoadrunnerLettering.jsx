import React from 'react';
import { RR } from './roadrunnerBrand';

// ── THE NAME, DRAWN ───────────────────────────────────────────────────────────
// Why this exists: the name used to be a <span> in a condensed *system* font with a glow
// behind it, and the badge carried the same name typed in a monospace arc. Neither is a
// mark. A system font is Helvetica on an iPhone and Roboto on an Android, so the one thing
// a company is known by changed shape depending on which pocket it came out of — and at
// 23px in the masthead the arced version was an unreadable smudge of letters. That is the
// whole answer to "why does it feel not thought about": nothing was drawn.
//
// So it is drawn. One weight of tube, round ends, a squared-off O to match the O of a road
// sign, no borrowed typeface anywhere. It is identical on every device, it scales from a
// badge to a gantry without turning to mush, and it belongs to the book.
const H = 22; // cap height — the unit every coordinate below is measured in
const WEIGHT = 3.2; // the tube
const GAP = 5; // air between letters, which is what makes it read as a sign and not as a word

// Each letter is one path in a box H tall, starting at x=0.
const LETTERS = {
  R: { w: 15, d: 'M0 22V0H8.6A5.7 5.7 0 0 1 8.6 11.4H0M8.6 11.4L15 22' },
  O: { w: 15, d: 'M4 0H11A4 4 0 0 1 15 4V18A4 4 0 0 1 11 22H4A4 4 0 0 1 0 18V4A4 4 0 0 1 4 0Z' },
  A: { w: 15, d: 'M0 22L7.5 0L15 22M3.1 14.2H11.9' },
  D: { w: 15, d: 'M0 0V22M0 0H4.8C11.2 0 15 4.9 15 11S11.2 22 4.8 22H0' },
  U: { w: 15, d: 'M0 0V13A7.5 7.5 0 0 0 15 13V0' },
  N: { w: 15, d: 'M0 22V0L15 22V0' },
  E: { w: 13, d: 'M13 0H0V22H13M0 11H10' },
};

const WORD = 'ROADRUNNER';

// The word is measured once, at load: each letter keeps its own width, because a sign is
// cut to fit the word and not the word squeezed to fit a grid.
const PLACED = [];
let cursor = 0;
for (const char of WORD) {
  const letter = LETTERS[char];
  if (!letter) continue;
  PLACED.push({ d: letter.d, x: cursor });
  cursor += letter.w + GAP;
}
const WIDTH = cursor - GAP;

export default function RoadrunnerLettering({ height = 14, core = RR.neonCore, tube = RR.neon, style }) {
  const width = (height * WIDTH) / H;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`-2 -2 ${WIDTH + 4} ${H + 4}`}
      role="img"
      aria-label="Roadrunner"
      style={{ display: 'block', overflow: 'visible', ...style }}
    >
      {/* The gas around the tube. Two wide translucent strokes rather than a blur filter,
          because a filter on a sticky masthead is re-run on every scrolled pixel on a
          handset — this costs nothing and looks the same. */}
      <g fill="none" stroke={tube} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity="0.16">
        {PLACED.map((letter, i) => (
          <path key={i} d={letter.d} transform={`translate(${letter.x} 0)`} />
        ))}
      </g>
      <g fill="none" stroke={tube} strokeWidth={4.8} strokeLinecap="round" strokeLinejoin="round" opacity="0.42">
        {PLACED.map((letter, i) => (
          <path key={i} d={letter.d} transform={`translate(${letter.x} 0)`} />
        ))}
      </g>
      {/* the tube itself */}
      <g fill="none" stroke={core} strokeWidth={WEIGHT} strokeLinecap="round" strokeLinejoin="round">
        {PLACED.map((letter, i) => (
          <path key={i} d={letter.d} transform={`translate(${letter.x} 0)`} />
        ))}
      </g>
    </svg>
  );
}