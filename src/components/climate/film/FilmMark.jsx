import React from 'react';

// ── THE FILM'S MARK ───────────────────────────────────────────────────────────
// Brian, 7 December: "could have coolasfuck symbol mark for film… would need to beat any
// human or intelligence ever seen, not corporate in any way."
//
// No mark beats every mark. A mark that is TRUE beats a mark that is clever, so this one
// has nothing invented in it: x = x is six strokes and no drawing at all. A cross is two
// strokes. An equals is two strokes. The whole name of the record is therefore six
// straight lines, flat-ended, the same weight, in one colour — which is the only honest
// way to draw a thing that says nothing stands above anything else.
//
// What makes it a film mark rather than a logo is that it can be STRUCK. The six strokes
// draw themselves in reading order — cross, equals, cross — so the first frame of the film
// is the name being made rather than a picture arriving. A still logo cannot do that; this
// can, and it is the same glyph in both places.
//
// Deliberately not: a circle, a shield, a leaf, a globe, a swoosh, a gradient, a drop
// shadow, a serif monogram. Every one of those is a company saying something it has not
// done. This is a rule, drawn.

const INK = '#1a1612';

// Six strokes, drawn in the order a person reads them: x, then =, then x.
// Lengths are the real path lengths, so the stroke draws exactly once and stops.
const STROKES = [
  { d: 'M18 20 L78 80', len: 85, delay: 0 },
  { d: 'M78 20 L18 80', len: 85, delay: 170 },
  { d: 'M108 42 L212 42', len: 104, delay: 400 },
  { d: 'M108 58 L212 58', len: 104, delay: 560 },
  { d: 'M242 20 L302 80', len: 85, delay: 790 },
  { d: 'M302 20 L242 80', len: 85, delay: 960 },
];

export default function FilmMark({ color = INK, className = '', label = 'x = x' }) {
  return (
    <svg
      viewBox="0 0 320 100"
      className={className}
      role="img"
      aria-label={label}
      style={{ overflow: 'visible', display: 'block' }}
    >
      <style>{`
        @keyframes filmMarkDraw { to { stroke-dashoffset: 0; } }
        .film-mark-stroke { animation: filmMarkDraw 520ms cubic-bezier(0.22, 0.61, 0.36, 1) forwards; }
        @media (prefers-reduced-motion: reduce) {
          .film-mark-stroke { animation-duration: 1ms; animation-delay: 0ms !important; }
        }
      `}</style>
      {STROKES.map((stroke) => (
        <path
          key={stroke.d}
          d={stroke.d}
          stroke={color}
          strokeWidth="10"
          fill="none"
          strokeLinecap="butt"
          strokeLinejoin="miter"
          className="film-mark-stroke"
          style={{
            strokeDasharray: stroke.len,
            strokeDashoffset: stroke.len,
            animationDelay: `${stroke.delay}ms`,
          }}
        />
      ))}
    </svg>
  );
}