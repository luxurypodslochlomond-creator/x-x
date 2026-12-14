import React from 'react';
import { RR } from './roadrunnerBrand';
import { condensed } from './roadrunnerUi';

// ── THE SIGN, LIT ────────────────────────────────────────────────────────────
// A chrome gradient was the old wordmark, and chrome is what a sticker looks like,
// not what a sign looks like. This is the other thing: flat amber with a hot filament
// down the middle of it and three soft haloes around it, so the word reads as a tube
// of gas rather than as type that has been coloured in.
export const neonType = (size) => ({
  fontFamily: condensed,
  fontWeight: 800,
  fontSize: size,
  letterSpacing: '0.16em',
  lineHeight: 1,
  color: RR.neonCore,
  textShadow: `0 0 2px ${RR.neonCore}, 0 0 9px ${RR.glow}, 0 0 24px ${RR.glow}, 0 0 48px ${RR.glowWide}`,
  whiteSpace: 'nowrap',
});

export default function RoadrunnerWordmark({ size = 13, style, children = 'ROADRUNNER' }) {
  return <span style={{ ...neonType(size), ...style }}>{children}</span>;
}