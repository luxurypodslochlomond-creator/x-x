import React from 'react';
import { RR } from './roadrunnerBrand';
import { mono } from './roadrunnerUi';

// Three marker lights and a wordmark. The lights sit in front of the name because
// on a truck they sit in front of everything — that is the whole idea of the mark.
export default function RoadrunnerMark({ tone = 'light', size = 20 }) {
  const ink = tone === 'light' ? RR.amber : RR.cab;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: size * 0.42 }}>
      <span style={{ display: 'inline-flex', gap: size * 0.13 }}>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            style={{
              width: size * 0.23,
              height: size * 0.23,
              borderRadius: '50%',
              background: ink,
              opacity: i === 2 ? 0.55 : 1,
            }}
          />
        ))}
      </span>
      <span
        style={{
          fontFamily: mono,
          fontWeight: 800,
          fontSize: size,
          letterSpacing: '0.2em',
          color: ink,
          lineHeight: 1,
        }}
      >
        ROADRUNNER
      </span>
    </span>
  );
}