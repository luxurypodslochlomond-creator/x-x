import React from 'react';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { defectStanding, openDefects } from '@/components/roadrunner/trucks/defects';

// ── A THUMB IN THE RAIN SIGNS OFF THE WRONG LINE ─────────────────────────────
// So the last thing signed off stays visible for a day, with one way back. Without this the
// block vanished the instant the last defect closed, and a mis-tap could only be corrected
// by raising a fault that was not there.
const justFixed = (vehicle) =>
  (Array.isArray(vehicle?.defects) ? vehicle.defects : []).find(
    (defect) => defect.fixed_at && Date.now() - new Date(defect.fixed_at).getTime() < 86400000
  ) || null;

// ── WHAT IS WRONG WITH IT, AND WHO SAYS IT IS FIXED ──────────────────────────
// This sits directly under the walk round because that is where it comes from. Nothing here
// is typed: the chips raise it, this reads it back, and the only thing a man does on this
// block is say when it is done.
//
// The clock on each line is the point. "Mirror — 2 days ago" is a fact that a fitter can be
// asked about; a tick in a box is a claim. And when one of them is serious, the block says
// the book will not call the wagon ready, in the stop ink, above everything else on the page.
export default function Defects({ vehicle, onFix, onReopen }) {
  const { t } = useRoadrunnerLanguage();
  const open = openDefects(vehicle);
  const done = open.length ? null : justFixed(vehicle);

  if (!open.length && !done) return null;

  const standing = defectStanding(vehicle);
  const serious = standing === 'stop';

  const age = (defect) => {
    const days = Math.floor((Date.now() - new Date(defect.at).getTime()) / 86400000);
    if (days <= 0) return t('today');
    if (days === 1) return t('yesterday');
    return t('{n} days ago', { n: days });
  };

  // Nothing open, and something signed off today: one quiet line and the way back.
  if (!open.length) {
    return (
      <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'wrap' }}>
        <span
          style={{
            flex: '1 1 150px',
            minWidth: 0,
            fontFamily: mono,
            fontSize: 9,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'rgba(18,19,15,0.45)',
            lineHeight: 1.7,
          }}
        >
          {`${t('signed off')} · ${t(done.word)} · ${age({ at: done.fixed_at })}`}
        </span>
        <button
          type="button"
          onClick={() => onReopen(done.id)}
          style={{
            flexShrink: 0,
            minHeight: 34,
            padding: '0 10px',
            border: '1px dashed rgba(18,19,15,0.24)',
            background: 'transparent',
            color: 'rgba(18,19,15,0.6)',
            borderRadius: 3,
            fontFamily: condensed,
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            cursor: 'pointer',
          }}
        >
          {t('put it back')}
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        marginTop: 16,
        padding: '11px 12px 12px',
        borderLeft: `3px solid ${serious ? '#B3261E' : '#8C5A1E'}`,
        background: serious ? 'rgba(179,38,30,0.06)' : 'rgba(140,90,30,0.06)',
        borderRadius: 2,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 9 }}>
        <span
          style={{
            flex: 1,
            fontFamily: mono,
            fontSize: 9,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: serious ? '#B3261E' : '#8C5A1E',
          }}
        >
          {serious ? t('off the road until signed off') : t('open defects')}
        </span>
        <span style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.12em', color: 'rgba(18,19,15,0.45)' }}>
          {open.length}
        </span>
      </div>

      {open.map((defect) => (
        <div
          key={defect.id}
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 10,
            marginTop: 10,
            paddingTop: 10,
            borderTop: '1px solid rgba(18,19,15,0.10)',
          }}
        >
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontFamily: condensed,
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                lineHeight: 1.3,
                color: defect.dangerous ? '#8A2A0E' : 'rgba(18,19,15,0.82)',
              }}
            >
              {t(defect.word)}
            </div>
            {defect.note ? (
              <p style={{ margin: '4px 0 0', fontSize: 13.5, lineHeight: 1.55, color: 'rgba(18,19,15,0.72)' }}>
                {defect.note}
              </p>
            ) : null}
            <div
              style={{
                marginTop: 4,
                fontFamily: mono,
                fontSize: 9,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'rgba(18,19,15,0.45)',
              }}
            >
              {`${t('raised')} ${age(defect)}`}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onFix(defect.id)}
            style={{
              flexShrink: 0,
              minHeight: 38,
              padding: '0 11px',
              border: '1px solid rgba(18,19,15,0.24)',
              background: 'rgba(255,255,255,0.7)',
              color: '#1E5B37',
              borderRadius: 3,
              fontFamily: condensed,
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            {t('signed off')}
          </button>
        </div>
      ))}

      {serious ? (
        <p
          style={{
            margin: '10px 0 0',
            fontFamily: mono,
            fontSize: 9,
            letterSpacing: '0.1em',
            lineHeight: 1.7,
            textTransform: 'uppercase',
            color: 'rgba(179,38,30,0.8)',
          }}
        >
          {t('the book will not call this wagon ready until these are signed off')}
        </p>
      ) : null}
    </div>
  );
}