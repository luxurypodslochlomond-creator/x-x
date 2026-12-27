import React from 'react';
import { LAMP_INK, LAMP_WORD, lampFor, dayWords } from '@/components/roadrunner/trucks/vehicleLamps';
import { mono } from '@/components/roadrunner/roadrunnerUi';
import LampLens from '@/components/roadrunner/LampLens';

// ── A LAMP, DRAWN AS A LAMP ───────────────────────────────────────────────────
// Brian, more than once, about the dashboard: it shows coloured dots and words where it should
// show lamps. A dot is a data point. A lamp is a thing on a vehicle that is either lit or not,
// and a man reads it without being taught — which is why the wagon's page carries these and
// not a status chip.
//
// The drawing itself now lives in LampLens, because the dash was drawing its own version of
// the same idea and two drawings of one thing is how a product stops feeling like one
// product. This file is the state and the word; the lens is the lamp.
export default function VehicleLamp({ state = 'unset', size = 13, days = null, showWords = false }) {
  const ink = LAMP_INK[state] || LAMP_INK.unset;
  const lit = state !== 'unset';
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, flexShrink: 0 }}>
      <LampLens ink={ink.lit} core={ink.core} halo={ink.halo} lit={lit} size={size} />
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