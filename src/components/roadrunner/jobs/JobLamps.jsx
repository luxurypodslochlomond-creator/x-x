import React from 'react';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { RR as screen } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { LAMP } from '@/components/roadrunner/jobs/jobTraffic';
import LampLens from '@/components/roadrunner/LampLens';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THREE LAMPS, THE WAY THE SHEET HAS THREE TICKS ───────────────────────────
// POD RETURNED · INVOICE SENT · INVOICE PAID. On the list they are small and read-only; in the
// editor they are tapped, because a driver finishing a job is standing at the back of a trailer
// with one hand free, and a tick he can light with a thumb is the whole of what this needs.
const FLAGS = [
  { key: 'pod_returned', lamp: RR.amber, word: 'POD' },
  { key: 'invoice_sent', lamp: RR.amber, word: 'invoice' },
  { key: 'invoice_paid', lamp: '#5FB894', word: 'paid' },
];

// The pale centre of each face. One map, so a lamp in a list burns exactly the way the same
// lamp burns on the dash — see LampLens for why that matters.
const CORE = { amber: '#FFF3D2', green: '#DFFFF3', red: '#FFD9CE', off: '#F5F2EA' };

export function Lamp({ lamp = 'off', size = 8, glow = true }) {
  const colour = LAMP[lamp] || LAMP.off;
  return (
    <LampLens
      ink={colour}
      core={CORE[lamp] || CORE.off}
      lit={lamp !== 'off' && glow !== false}
      size={size}
      halo={`${colour}44`}
    />
  );
}

export default function JobLamps({ job = {}, onToggle }) {
  const { t } = useRoadrunnerLanguage();

  if (!onToggle) {
    return (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9, flexWrap: 'wrap' }}>
        {FLAGS.map((flag) => (
          <span key={flag.key} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Lamp lamp={job[flag.key] ? (flag.key === 'invoice_paid' ? 'green' : 'amber') : 'off'} size={6} />
            <span
              style={{
                fontFamily: mono,
                fontSize: 8.5,
                letterSpacing: '0.13em',
                textTransform: 'uppercase',
                color: job[flag.key] ? screen.dim : screen.faint,
              }}
            >
              {t(flag.word)}
            </span>
          </span>
        ))}
      </span>
    );
  }

  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {FLAGS.map((flag) => {
        const on = Boolean(job[flag.key]);
        return (
          <button
            key={flag.key}
            type="button"
            aria-pressed={on}
            onClick={() => onToggle(flag.key, !on)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              padding: '8px 12px',
              borderRadius: 3,
              cursor: 'pointer',
              minHeight: 44,
              border: `2px solid ${on ? flag.lamp : screen.steel}`,
              background: on ? 'rgba(255,176,32,0.08)' : 'transparent',
              color: on ? screen.bone : screen.faint,
              fontFamily: condensed,
              fontWeight: 800,
              fontSize: 11.5,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              lineHeight: 1,
              boxShadow: on ? `0 0 12px ${flag.lamp}44` : 'none',
            }}
          >
            <Lamp lamp={on ? (flag.key === 'invoice_paid' ? 'green' : 'amber') : 'off'} size={9} />
            {t(flag.word)}
          </button>
        );
      })}
    </div>
  );
}