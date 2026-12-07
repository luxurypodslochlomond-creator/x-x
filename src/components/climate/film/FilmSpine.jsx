import React from 'react';

// ── THE SPINE OF THE FILM ─────────────────────────────────────────────────────
// The film has no logo card, no count, no address until its last frame. What it has instead
// is the mark itself, lying behind every sentence — and each beat strikes one stroke of it.
//
// Six strokes, six beats. By the time the last line has been read, x = x has been made on
// the screen without ever being announced: the film's own structure is the rule. Nothing is
// being shown off; the thing the film is about simply accumulates behind the words.
//
// Same six strokes as the printed mark. Flat-ended, one weight, no curve, no flourish.

const STROKES = [
  { d: 'M18 20 L78 80', len: 85 },
  { d: 'M78 20 L18 80', len: 85 },
  { d: 'M108 42 L212 42', len: 104 },
  { d: 'M108 58 L212 58', len: 104 },
  { d: 'M242 20 L302 80', len: 85 },
  { d: 'M302 20 L242 80', len: 85 },
];

export default function FilmSpine({ revealed = 0, signal = false, className = '' }) {
  return (
    <svg
      viewBox="0 0 320 100"
      aria-hidden="true"
      className={className}
      style={{
        overflow: 'visible',
        display: 'block',
        opacity: signal ? 1 : 0.55,
        transition: 'opacity 900ms linear',
      }}
    >
      {STROKES.map((stroke, i) => (
        <path
          key={stroke.d}
          d={stroke.d}
          stroke={signal ? '#e2602a' : '#3a322c'}
          strokeWidth="10"
          fill="none"
          strokeLinecap="butt"
          strokeLinejoin="miter"
          style={{
            strokeDasharray: stroke.len,
            strokeDashoffset: revealed > i ? 0 : stroke.len,
            transition: 'stroke-dashoffset 1400ms cubic-bezier(0.22, 0.61, 0.36, 1)',
          }}
        />
      ))}
    </svg>
  );
}