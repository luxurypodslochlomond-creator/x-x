import React from 'react';

// ── THE BIRD, DRAWN AGAIN ────────────────────────────────────────────────────
// Brian, 15 December: "roadrunner is error bri think we need logo rethink it".
//
// He was looking at two things and calling them one fault, and he was right about both.
// In the painting, a painted bird running beside a painted lorry was never anything but a
// sticker that had learned to blend in — it is gone from the picture, because the picture
// is the motor. And the mark itself had gone soft: five colours and seven small shapes
// inside thirty-four pixels, an ember patch three pixels wide and an eye under two, which
// on a phone is a smudge with a beak. A mark that only reads at poster size is not a mark.
//
// So the bird is drawn again with fewer, bigger, harder shapes, and the same five true
// colours a greater roadrunner actually wears:
//
//   ONE LONG TAIL, held straight out behind her. It is the whole idea — the tail is what
//   makes a roadrunner a roadrunner — so it is the longest thing in the drawing and it
//   tapers to a point instead of fraying into feathers.
//   THE CREST, three hard spikes up and back, because a shaggy crest at small size reads
//   as a crown and a crown reads as a bird.
//   THE BEAK, long and pointed, well clear of the head, so the direction of travel is
//   unmistakable even at twenty pixels.
//   BOTH LEGS OFF THE GROUND, one reaching forward and one trailing, because the bird's
//   only claim to the name is that it does not walk.
//   AND ONE EMBER PATCH behind the eye, bigger than before — the single hot thing on the
//   bird, and the only warm note in a mark that otherwise reads as ink.
//
// The silhouette is unchanged in one respect that matters: she still runs to the right,
// the same way every lorry on this site faces, and the viewBox is untouched so every
// caller — the sign, the badge, the ticket, the card — keeps its own placement.
//
// ── SHE HAS TO *READ* RIGHT, NOT MERELY POINT RIGHT ──────────────────────────
// Brian, 16 December: "coming up right not pointing left or is it me". It was not him. The
// drawing ran right, but the biggest shape in it was the tail — a straight blade sixty units
// long lying flat out to the left, while the beak was a thin dark sliver on the right. At
// thirty-four pixels the eye takes the mass first and the beak last, so the mark read as an
// arrow pointing left with a bird stuck on the end of it. A mark whose direction is a matter
// of opinion has no direction.
//
// So the tail is shorter and swept up and back, forked into two feathers instead of one flat
// blade, and the beak is taller and carries its weight further forward. The rightmost point
// and the lowest reaching foot are now both on the right-hand side, so the mark leans the way
// she is going. Nothing else moved: same viewBox, same colours, same five true ones.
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
      {/* ── THE TAIL: two long feathers, swept up and back ──
          Still the longest thing in the drawing, because the tail is the whole idea — but it
          is held up behind her rather than lying flat out to the left, so it can no longer be
          mistaken for the arrowhead. */}
      <path d="M-4 -7 Q-26 -23 -44 -34 Q-36 -20 -30 -8 Z" fill={body} />
      <path d="M-4 3 Q-22 -2 -38 -10 Q-28 2 -22 9 Z" fill={body} />
      {plumage && <path d="M-44 -34 Q-39 -25 -34 -15 L-38 -10 Q-40 -22 -44 -34 Z" fill={ink.cream} />}

      {/* ── THE BODY: a full teardrop, chest low and forward ── */}
      <ellipse cx="7" cy="2" rx="26" ry="12.5" fill={body} />

      {/* ── THE NECK AND HEAD, carried forward the way she runs ── */}
      <path d="M15 -5 Q31 -13 35 -29 L50 -25 Q46 -5 26 9 Z" fill={body} />
      <circle cx="42" cy="-30" r="9" fill={body} />

      {/* ── THE CREST: three hard spikes up and back ── */}
      <path d="M36 -37 L26 -56 L37 -44 L35 -58 L44 -45 L47 -57 L51 -40 Z" fill={body} />

      {/* ── THE WING, as one bar rather than a set of feathers ── */}
      <path d="M-6 -6 Q10 -11 24 -4 Q11 -1 -4 1 Z" fill={ink ? '#5C3C24' : body} />

      {plumage && (
        <g>
          {/* the pale underside every roadrunner shows as it runs */}
          <ellipse cx="4" cy="8.5" rx="18" ry="5" fill={ink.cream} />
          {/* the bare ember skin behind the eye, then the eye itself */}
          <circle cx="37" cy="-32" r="4.6" fill={ink.ember} />
          <circle cx="43" cy="-31.5" r="2.2" fill={ink.cream} />
        </g>
      )}

      {/* ── BOTH FEET OFF THE GROUND ── */}
      <g stroke={leg} strokeWidth="3.8" strokeLinecap="round" fill="none">
        <path d="M9 13 L21 34 L36 41" />
        <path d="M2 13 L-7 33 L7 45" />
      </g>

      {/* the beak last, so it is never covered by anything */}
      {/* taller than it was, and level, so at twenty pixels the beak still says which way
          she is going instead of dissolving into the head */}
      <path d="M49 -35 L73 -27 L49 -18 Z" fill={ink ? ink.beak : color} />
    </g>
  );
}