import React from 'react';
import { RR } from './roadrunnerBrand';
import './roadrunner-front.css';

// ── THE LINE LAID BY HAND ────────────────────────────────────────────────────
// A pinstripe is not a border. It is two thin lines pulled in one movement, with a
// flick where the brush lifts, and a diamond where they meet in the middle — the
// oldest signature in custom paint, and the one thing on this page that says a person
// did it rather than a stylesheet.
//
// Drawn as a path rather than a border so the ends can lift away from the edge: a
// straight rule is a form field, a line with a flick on the end is a build.
export default function PinstripeRule({ tone = RR.neon, opacity = 0.7, height = 16 }) {
  return (
    <svg
      className="rrf-pinstripe"
      viewBox="0 0 600 16"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ height }}
    >
      <path d="M4 6 H 268" fill="none" stroke={tone} strokeWidth="1.1" opacity={opacity} />
      <path d="M332 6 H 596" fill="none" stroke={tone} strokeWidth="1.1" opacity={opacity} />
      <path d="M4 11 H 254" fill="none" stroke={tone} strokeWidth="0.7" opacity={opacity * 0.5} />
      <path d="M346 11 H 596" fill="none" stroke={tone} strokeWidth="0.7" opacity={opacity * 0.5} />
      {/* the diamond where the brush stops and starts again */}
      <path d="M300 2.5 L 307 8 L 300 13.5 L 293 8 Z" fill="none" stroke={tone} strokeWidth="1.1" opacity={opacity} />
      {/* the flicks: the line lifting off the surface at each end */}
      <path d="M4 6 C 10 6, 14 3.5, 18 1.5" fill="none" stroke={tone} strokeWidth="0.9" opacity={opacity * 0.65} />
      <path d="M596 6 C 590 6, 586 3.5, 582 1.5" fill="none" stroke={tone} strokeWidth="0.9" opacity={opacity * 0.65} />
    </svg>
  );
}