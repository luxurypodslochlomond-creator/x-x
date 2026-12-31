import React from 'react';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { dayWords } from '@/components/roadrunner/trucks/vehicleLamps';

// ── THE LIGHT, ON THE RUN ────────────────────────────────────────────────────
// Two lamps, each with its own name, each reading a rule that already existed before this
// component did: the road from the dates typed on this motor, the paper from jobStage().
// Side by side on purpose — see the argument in cabScore.js for why one combined lamp would
// be red every day of a run's life and therefore worth nothing.
const INK = {
  red: 'rgb(var(--rr-trace-red))',
  amber: 'rgb(var(--rr-trace-amber))',
  green: 'rgb(var(--rr-trace-green))',
  off: 'rgb(var(--rr-ui-rule))',
};

export default function CabScore({ score, ground }) {
  const { t } = useRoadrunnerLanguage();
  if (!score) return null;

  const cells = [
    {
      key: 'road',
      label: t('the road'),
      lamp: score.road.lamp,
      value: score.road.lamp === 'off' ? t('no dates yet') : t(dayWords(score.road.days)),
      note: score.road.label,
    },
    {
      key: 'paper',
      label: t('the paper'),
      lamp: score.paper.lamp,
      value: t(score.paper.word || 'nothing owed'),
      note: '',
    },
  ];

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 1,
        background: ground.rule,
        border: `1px solid ${ground.rule}`,
      }}
    >
      {cells.map((cell) => (
        <div key={cell.key} style={{ background: ground.panel, padding: '8px 10px', minWidth: 0 }}>
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontFamily: mono,
              fontSize: 8.5,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: ground.faint,
            }}
          >
            <span
              aria-hidden="true"
              style={{ width: 7, height: 7, borderRadius: 9, flex: '0 0 auto', background: INK[cell.lamp] || INK.off }}
            />
            {cell.label}
          </span>
          <span
            style={{
              display: 'block',
              marginTop: 3,
              fontFamily: condensed,
              fontSize: 15,
              fontWeight: 800,
              lineHeight: 1.15,
              color: ground.ink,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {cell.value}
          </span>
          {cell.note ? (
            <span
              style={{
                display: 'block',
                marginTop: 2,
                fontFamily: mono,
                fontSize: 8.5,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: ground.faint,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {cell.note}
            </span>
          ) : null}
        </div>
      ))}
    </div>
  );
}