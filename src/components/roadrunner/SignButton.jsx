import React from 'react';
import { RR } from './roadrunnerBrand';
import { condensed } from './roadrunnerUi';

// ── A CONTROL THAT IS A SIGN, NOT A BUTTON ───────────────────────────────────
// The book's actions were rounded rectangles: amber fill, dark text, 4px radius — the
// same control as every other app on the internet, sat underneath a masthead that had
// been drawn as a truck. That mismatch is what made the page feel like a form with a
// theme painted on it rather than something off the road.
//
// A driver does not press a sign. He reads one, and the sign is bolted to something.
// So the plate has a heavy edge in the sign's own colour, condensed capitals with the
// tracking of a route number, a rivet at each end where it is fixed to its post, and —
// on the one action that matters — a lit tube around the edge instead of a solid fill.
// Nothing is filled flat, because a flat fill is a web button; a lit edge is a lamp.
const TONES = {
  lit: {
    plate: 'rgba(255,176,32,0.09)',
    edge: RR.neon,
    text: RR.neon,
    glow: `0 0 16px ${RR.glow}, inset 0 0 14px rgba(255,176,32,0.12)`,
  },
  plate: {
    plate: 'rgba(255,255,255,0.05)',
    edge: 'rgba(245,242,234,0.34)',
    text: RR.bone,
    glow: 'none',
  },
  quiet: {
    plate: 'transparent',
    edge: 'rgba(245,242,234,0.18)',
    text: RR.faint,
    glow: 'none',
  },
  stop: {
    plate: 'rgba(193,18,31,0.12)',
    edge: RR.signRed,
    text: '#F08A84',
    glow: '0 0 12px rgba(193,18,31,0.3)',
  },
  // ── THE SAME PLATE, ON PAPER ──────────────────────────────────────────────
  // A sign drawn for a dark cab cannot be bolted to the record's paper: cream text on a
  // white sheet is a sign nobody can read. So the same plate is cut again in the paper's
  // own inks — the ember edge and the umber lettering of the yard — and it stays the same
  // object: heavy edge, rivet at each end, condensed capitals. One control, two grounds.
  paperLit: {
    plate: 'rgba(210,69,30,0.07)',
    edge: RR.birdEmber,
    text: '#8A2A0E',
    glow: 'none',
  },
  paper: {
    plate: 'rgba(255,255,255,0.62)',
    edge: 'rgba(18,19,15,0.3)',
    text: RR.birdUmber,
    glow: 'none',
  },
};

const rivet = {
  position: 'absolute',
  top: '50%',
  width: 3,
  height: 3,
  marginTop: -1.5,
  borderRadius: '50%',
  background: 'currentColor',
  opacity: 0.42,
};

export default function SignButton({ tone = 'plate', size = 'md', disabled, style, children, ...rest }) {
  const t = TONES[tone] || TONES.plate;
  const small = size === 'sm';

  return (
    <button
      type="button"
      {...rest}
      disabled={disabled}
      className={`rrf-sign-button${rest.className ? ` ${rest.className}` : ''}`}
      data-tone={tone}
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        gap: small ? 6 : 8,
        padding: small ? '6px 15px' : '9px 18px',
        borderRadius: 3,
        border: `2px solid ${t.edge}`,
        background: t.plate,
        color: t.text,
        fontFamily: condensed,
        fontWeight: 800,
        fontSize: small ? 11 : 12.5,
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        lineHeight: 1,
        whiteSpace: 'nowrap',
        cursor: disabled ? 'default' : 'pointer',
        opacity: disabled ? 0.55 : 1,
        boxShadow: t.glow,
        ...style,
      }}
    >
      <span aria-hidden style={{ ...rivet, left: 4 }} />
      {children}
      <span aria-hidden style={{ ...rivet, right: 4 }} />
    </button>
  );
}