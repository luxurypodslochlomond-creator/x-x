import React from 'react';

// ── THE CRYSTAL, DRAWN FROM ITS OWN RULES ────────────────────────────────────
// A snowflake is the one shape that does not need to be generated, because it is not designed:
// it is what three rules look like after twenty minutes in a cloud. Water packs hexagonally,
// so six is not a choice; the six arms match because they grew in the same pocket of air at the
// same moment; and the branching is an instability — a bump on the growing edge reaches richer
// vapour, grows faster, sharpens, and a smooth face becomes a fern.
//
// So this is drawn the way it grows: ONE arm, defined once, repeated six times round the
// centre. Change the arm and the whole crystal changes, which is exactly the relationship the
// real thing has with its conditions. Nothing here is decorated, and nothing here can come out
// wrong the way lettering in a generated picture does.
//
// It is a stroke drawing rather than a fill on purpose: ice is clear, and a clear thing is read
// by its edges. The glow is the light coming through it, not a sticker behind it.

// One arm, pointing straight up from the centre. Everything below is that arm's own anatomy.
const SPINE = 'M0,-9 L0,-101';
const BRANCHES = [
  { y: -33, len: 31, twig: true },
  { y: -52, len: 25, twig: true },
  { y: -68, len: 18 },
  { y: -82, len: 11 },
  { y: -92, len: 6 },
];

// A side branch leaves the spine at sixty degrees, the angle the lattice itself makes, and a
// twig leaves the branch at sixty degrees again. That is the whole of the fern.
function branch({ y, len, twig }, side) {
  const dx = 0.866 * len;
  const dy = 0.5 * len;
  const tip = { x: side * dx, y: y - dy };
  const lines = [`M0,${y} L${tip.x},${tip.y}`];
  if (twig) {
    const t = 0.62;
    const from = { x: side * dx * t, y: y - dy * t };
    const tdx = 0.866 * len * 0.34;
    const tdy = 0.5 * len * 0.34;
    lines.push(`M${from.x},${from.y} L${side * (dx * t + tdx)},${from.y - tdy}`);
  }
  return lines.join(' ');
}

export default function SnowCrystal({
  size = 120,
  colour = 'currentColor',
  halo = null,
  className,
  style,
  title,
}) {
  const arm = [
    SPINE,
    ...BRANCHES.flatMap((b) => [branch(b, 1), branch(b, -1)]),
  ].join(' ');

  return (
    <svg
      viewBox="-110 -110 220 220"
      width={size}
      height={size}
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      style={{
        display: 'block',
        overflow: 'visible',
        filter: halo ? `drop-shadow(0 0 7px ${halo})` : undefined,
        ...style,
      }}
    >
      {title ? <title>{title}</title> : null}
      {/* The plate the arms grow out of: a small hexagon, corner up, with the light caught in it. */}
      <polygon
        points="0,-10 8.66,-5 8.66,5 0,10 -8.66,5 -8.66,-5"
        fill="none"
        stroke={colour}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="0" cy="0" r="2.2" fill={colour} />
      <g stroke={colour} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <path key={angle} d={arm} transform={`rotate(${angle})`} />
        ))}
      </g>
    </svg>
  );
}