import React from 'react';

// ── THE BIRD ─────────────────────────────────────────────────────────────────
// One drawing, used at badge size and at decal size, so the mark on the ticket is
// the same bird as the one on the badge. Tail up, crest back, beak out, both feet
// off the ground — the only way a bird that outruns a car is ever drawn.
//
// ── AND THE BIRD HAS ITS OWN COLOURS NOW ─────────────────────────────────────
// A greater roadrunner is not a black bird and it is not a red one. It is a streaked
// burnt-umber bird with cream underneath, black-and-white barring on the wings, a shaggy
// crest, a bare ember-red patch of skin behind the eye, slate-blue legs and a long dark
// tail tipped white. Those are the five values below, and they are the only colours this
// mark will ever be painted in when `plumage` is asked for. The single-tone mark stays
// exactly as it was for every caller that wants a silhouette at badge size.
//
// Rendered as a group, not an <svg>, so a caller can drop it inside its own canvas
// and place it with a transform.
const BIRD = '-62 -60 136 108';

export const birdViewBox = BIRD;

export const ROADRUNNER_PLUMAGE = {
  body: '#6E4A2E', // streaked umber — the back and the wings
  cream: '#E9DCC0', // the breast, the throat, the tips of the tail
  ember: '#D2451E', // the bare skin behind the eye, the one hot thing on the bird
  slate: '#5E6C77', // the legs, blue-grey from the shin down
  beak: '#2A2320', // nearly black, the way a beak is
};

export default function RoadrunnerBird({ color = '#FFB020', plumage = false }) {
  const ink = plumage ? ROADRUNNER_PLUMAGE : null;
  const body = ink ? ink.body : color;
  const leg = ink ? ink.slate : color;
  return (
    <g>
      <g fill={body}>
        {/* tail, swept up behind it */}
        <path d="M-8 0 L-54 -30 L-46 -34 L-58 -33 L-47 -25 L-55 -20 L-10 6 Z" />
        {/* body */}
        <ellipse cx="4" cy="3" rx="24" ry="11" />
        {/* neck up into the head */}
        <path d="M17 -3 Q33 -18 35 -33 L46 -29 Q42 -9 25 7 Z" />
        <circle cx="39" cy="-35" r="7.4" />
        {/* crest */}
        <path d="M35 -41 L27 -55 L41 -45 Z" />
      </g>
      {plumage && (
        <g>
          {/* the pale underside every roadrunner shows as it runs */}
          <ellipse cx="1" cy="7.5" rx="17" ry="5.4" fill={ink.cream} />
          {/* the white tips on a dark tail */}
          <path d="M-46 -34 L-58 -33 L-47 -25 Z" fill={ink.cream} />
          {/* the bare ember skin behind the eye, then the eye itself */}
          <circle cx="34.6" cy="-37" r="3.6" fill={ink.ember} />
          <circle cx="40.2" cy="-36.4" r="1.9" fill={ink.cream} />
        </g>
      )}
      {/* legs, mid-stride */}
      <g stroke={leg} strokeWidth="3.2" strokeLinecap="round" fill="none">
        <path d="M5 12 L11 35 L23 39" />
        <path d="M1 12 L-4 33 L9 43" />
      </g>
      {/* beak last, so it is never covered by the plumage */}
      <path d="M45 -38 L69 -32 L45 -28 Z" fill={ink ? ink.beak : color} />
    </g>
  );
}