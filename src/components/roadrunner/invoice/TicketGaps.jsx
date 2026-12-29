import React from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { gapsOn } from './paperReading';

// ── WHAT IS STILL BLANK, SAID BEFORE IT GOES OUT ────────────────────────────
// Not a score, not a percentage: the list of what a customer's accounts department will
// come back for, in the order it comes back. It appears once there is a ticket to check,
// and disappears when there is nothing left to say — a checklist that is always full of
// green ticks is a decoration, and this book does not print those.
export default function TicketGaps({ draft }) {
  const { t } = useRoadrunnerLanguage();
  const started = String(draft?.customer_name || '').trim() || (draft?.jobs || []).length;
  if (!started) return null;

  const gaps = gapsOn(draft);
  if (!gaps.length) {
    return (
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: mono, fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: RR.signal }}>
        {t('nothing missing — a paper, a customer, a date and a rate on every line')}
      </div>
    );
  }

  return (
    <div style={{ border: `1px solid ${RR.steel}`, borderLeft: `3px solid ${RR.amber}`, background: RR.panel, padding: '12px 14px 14px' }}>
      <div style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.amberDim, marginBottom: 8 }}>
        {t(gaps.length === 1 ? 'one thing still blank' : '{n} things still blank', { n: gaps.length })}
      </div>
      <div style={{ display: 'grid', gap: 5 }}>
        {gaps.map((gap) => (
          <div key={gap} style={{ fontFamily: condensed, fontSize: 15, lineHeight: 1.3, color: RR.bone }}>· {t(gap)}</div>
        ))}
      </div>
    </div>
  );
}