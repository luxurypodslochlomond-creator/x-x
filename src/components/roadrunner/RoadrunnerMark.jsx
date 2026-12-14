import React from 'react';
import { RR } from './roadrunnerBrand';
import { condensed } from './roadrunnerUi';
import RoadrunnerBird, { birdViewBox } from './RoadrunnerBird';

// A fleet decal, not a logo: the bird running, then the name set in heavy condensed
// capitals with the tracking opened out, the way a yard paints a name across a cab
// door. It reads at a glance from the far side of a truck, which is the only test a
// mark like this has to pass.
export default function RoadrunnerMark({ tone = 'light', size = 20 }) {
  const ink = tone === 'light' ? RR.amber : RR.cab;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: size * 0.36 }}>
      <svg width={size * 1.45} height={size * 1.15} viewBox={birdViewBox} aria-hidden="true">
        <RoadrunnerBird color={ink} />
      </svg>
      <span
        style={{
          fontFamily: condensed,
          fontWeight: 800,
          fontSize: size,
          letterSpacing: '0.26em',
          color: ink,
          lineHeight: 1,
          whiteSpace: 'nowrap',
        }}
      >
        ROADRUNNER
      </span>
    </span>
  );
}