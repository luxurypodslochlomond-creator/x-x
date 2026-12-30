import React from 'react';
import { mono } from '@/components/roadrunner/roadrunnerUi';
import { ticksOf } from '@/components/roadrunner/cab/cabRun';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THREE BOXES, ONE THUMB ───────────────────────────────────────────────────
// The same three columns he draws on paper, and the same three the yard board reads. Tapping one
// is the whole of the update: no form, no reason box, nothing to type with a glove on.
//
// A tick is drawn as a cut box rather than a switch, because a switch is a setting and this is a
// mark a man makes. When it is on, the box is filled and the tick inside it is knocked out of the
// fill — the same grammar as every other mark in this product, so it holds on paper and on ink.
const TICK_PATH = 'M4.6 12.4 9 16.8 19.4 6.4l1.9 1.9-12.3 12.3L2.7 14.3z';

export default function CabTicks({ job, onTick, ground }) {
  // The three words were printed straight out of the tick list, so a driver reading the cab in
  // Polish got loaded and tipped in English — on the only three controls he uses with a glove on.
  const { t } = useRoadrunnerLanguage();
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 7 }}>
      {ticksOf(job).map((tick) => (
        <button
          key={tick.key}
          type="button"
          onClick={() => onTick(tick.key)}
          aria-pressed={tick.on}
          style={{
            display: 'grid',
            justifyItems: 'center',
            gap: 6,
            padding: '10px 4px 9px',
            minHeight: 66,
            border: `1px solid ${tick.on ? ground.accent : ground.rule}`,
            background: tick.on ? ground.accent : 'transparent',
            color: tick.on ? (ground.key === 'cab' ? '#100E17' : '#FFFDF8') : ground.dim,
            cursor: 'pointer',
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <rect
              x="2.2"
              y="2.2"
              width="19.6"
              height="19.6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              opacity={tick.on ? 0.55 : 0.9}
            />
            {tick.on ? <path d={TICK_PATH} fill="currentColor" /> : null}
          </svg>
          <span
            style={{
              fontFamily: mono,
              fontSize: 8.6,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              lineHeight: 1.35,
              textAlign: 'center',
            }}
          >
            {t(tick.word)}
          </span>
        </button>
      ))}
    </div>
  );
}