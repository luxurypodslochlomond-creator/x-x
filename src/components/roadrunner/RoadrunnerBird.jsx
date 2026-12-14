import React from 'react';

// ── THE BIRD ─────────────────────────────────────────────────────────────────
// One drawing, used at badge size and at decal size, so the mark on the ticket is
// the same bird as the one on the badge. Tail up, crest back, beak out, both feet
// off the ground — the only way a bird that outruns a car is ever drawn.
//
// Rendered as a group, not an <svg>, so a caller can drop it inside its own canvas
// and place it with a transform.
const BIRD = '-62 -60 136 108';

export const birdViewBox = BIRD;

export default function RoadrunnerBird({ color = '#FFB020' }) {
  return (
    <g>
      <g fill={color}>
        {/* tail, swept up behind it */}
        <path d="M-8 0 L-54 -30 L-46 -34 L-58 -33 L-47 -25 L-55 -20 L-10 6 Z" />
        {/* body */}
        <ellipse cx="4" cy="3" rx="24" ry="11" />
        {/* neck up into the head */}
        <path d="M17 -3 Q33 -18 35 -33 L46 -29 Q42 -9 25 7 Z" />
        <circle cx="39" cy="-35" r="7.4" />
        {/* crest */}
        <path d="M35 -41 L27 -55 L41 -45 Z" />
        {/* beak */}
        <path d="M45 -38 L69 -32 L45 -28 Z" />
      </g>
      {/* legs, mid-stride */}
      <g stroke={color} strokeWidth="3.2" strokeLinecap="round" fill="none">
        <path d="M5 12 L11 35 L23 39" />
        <path d="M1 12 L-4 33 L9 43" />
      </g>
    </g>
  );
}