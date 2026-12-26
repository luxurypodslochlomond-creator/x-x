import React from 'react';
import { LAMP_INK, LAMP_WORD, lampFor, dayWords } from '@/components/roadrunner/trucks/vehicleLamps';
import { mono } from '@/components/roadrunner/roadrunnerUi';

// ── A LAMP, DRAWN AS A LAMP ───────────────────────────────────────────────────
// Brian, more than once, about the dashboard: it shows coloured dots and words where it should
// show lamps. A dot is a data point. A lamp is a thing on a vehicle that is either lit or not,
// and a man reads it without being taught — which is why the wagon's page carries these and
// not a status chip.
//
// It is drawn rather than filled: a dark rim, a lit face with a soft halo inside the glass, and
// a small pale centre so it reads as something burning rather than a circle of colour. Nothing
// animates. A lamp on a parked wagon does not flash, and one that did would be a phone asking
// for attention rather than a wagon telling a man something.
export default function VehicleLamp({ state = 'unset', size = 13, days = null, showWords = false }) {
  const ink = LAMP_INK[state] || LAMP_INK.unset;
  const lit = state !== 'unset';
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, flexShrink: 0 }}>
      <span
        aria-hidden
        style={{
          width: size,
          height: size,
          borderRadius: '50%',
          flexShrink: 0,
          background: lit
            ? `radial-gradient(circle at 38% 32%, rgba(255,255,255,0.85) 0%, ${ink.lit} 42%, ${ink.lit} 72%, rgba(0,0,0,0.32) 100%)`
            : `radial-gradient(circle at 38% 32%, rgba(255,255,255,0.9) 0%, rgba(18,19,15,0.14) 60%, rgba(18,19,15,0.28) 100%)`,
          border: `1px solid ${lit ? 'rgba(18,19,15,0.42)' : 'rgba(18,19,15,0.22)'}`,
          boxShadow: lit ? `0 0 0 2px ${ink.halo}, 0 0 9px ${ink.halo}` : 'none',
        }}
      />
      {showWords ? (
        <span
          style={{
            fontFamily: mono,
            fontSize: 9,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: lit ? ink.lit : 'rgba(18,19,15,0.45)',
          }}
        >
          {days !== null && days !== undefined && state !== 'unset' ? dayWords(days) : LAMP_WORD[state]}
        </span>
      ) : null}
    </span>
  );
}

// The lamp for a line, from its own date. Kept here so a caller never has to remember which
// of the two helpers it wanted.
export function LineLamp({ line, size = 11, showWords = false }) {
  const { key, days } = lampFor(line?.due_on);
  return <VehicleLamp state={key} size={size} days={days} showWords={showWords} />;
}