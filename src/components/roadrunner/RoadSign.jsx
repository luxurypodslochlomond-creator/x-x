import React from 'react';
import { RR } from './roadrunnerBrand';
import { condensed } from './roadrunnerUi';

// ── A PLATE OFF THE ROAD ─────────────────────────────────────────────────────
// Not a chip and not a pill: a sign. Rounded rectangle, a heavy border in the edge
// colour, condensed capitals inside, and — when it is lit — a halo around it, the way
// a sign looks when you are coming down the slip road at it.
//
// The tones are the real ones. Primary route is green on white. Motorway is blue on
// white. An information plate is black on white. Anything not carrying a message is
// left dark, so the one plate that IS lit is the one you are meant to read.
const TONES = {
  primary: { plate: RR.signGreen, edge: RR.signWhite, text: RR.signWhite, halo: 'rgba(11,107,58,0.6)' },
  motorway: { plate: RR.signBlue, edge: RR.signWhite, text: RR.signWhite, halo: 'rgba(11,79,138,0.6)' },
  info: { plate: RR.signWhite, edge: RR.ink, text: RR.ink, halo: 'rgba(245,242,234,0.45)' },
  dark: { plate: 'rgba(255,255,255,0.045)', edge: 'rgba(245,242,234,0.22)', text: RR.dim, halo: 'transparent' },
};

export default function RoadSign({ tone = 'dark', lit = false, size = 'md', style, children, ...rest }) {
  const t = TONES[tone] || TONES.dark;
  const small = size === 'sm';

  return (
    <span
      {...rest}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: small ? 5 : 7,
        padding: small ? '5px 9px' : '7px 13px',
        borderRadius: 6,
        border: `2px solid ${t.edge}`,
        background: t.plate,
        color: t.text,
        fontFamily: condensed,
        fontWeight: 800,
        fontSize: small ? 9.5 : 11,
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        lineHeight: 1,
        whiteSpace: 'nowrap',
        boxShadow: lit ? `0 0 18px ${t.halo}, inset 0 0 10px rgba(255,255,255,0.10)` : 'none',
        ...style,
      }}
    >
      {children}
    </span>
  );
}