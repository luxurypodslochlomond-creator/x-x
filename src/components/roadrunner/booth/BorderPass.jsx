import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { mono, condensed } from '@/components/roadrunner/roadrunnerUi';
import { BORDER_CODES, codeOf } from '@/components/roadrunner/booth/borderCodes';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE PASS A MAN HOLDS UP, NOT A LIST HE READS ────────────────────────────────
// The three numbers were on the cab already, one button each, and every one of them was three
// taps from a thumb that is wearing a glove and standing in a queue. A booth asks for the
// number; it does not ask for a job, a rate or a status. So this is the whole of what a window
// wants on one screen: where the wagon has come from and where it is going, the two plates the
// man on the gate is checking against his own screen, and every reference the run carries —
// big enough to read out at arm's length, or to turn round and show.
//
// White ground, for the same reason the single square is white: a booth's reader and a clerk's
// eye are both built for ink on paper, and a dark screen held up in a Portakabin window is a
// man being asked to step out of the queue. It says so at the foot, and it says the other true
// thing too — a page cannot turn the phone's brightness up, only he can.
//
// What it will not do is invent a reference. A code the run has not got is printed as missing,
// in the open, because the one thing worse than not having the ELO at the fence is believing
// you have it until the window asks.
export default function BorderPass({ job, onCode, onClose }) {
  const { t } = useRoadrunnerLanguage();
  useBodyScrollLock(true);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const plates = [
    { label: t('unit'), value: job?.vehicle_reg || '' },
    { label: t('trailer'), value: job?.trailer_reg || '' },
  ];

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('border pack')}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 110,
        background: '#FFFFFF',
        color: '#000000',
        display: 'flex',
        flexDirection: 'column',
        padding: 'calc(10px + env(safe-area-inset-top)) 14px calc(12px + env(safe-area-inset-bottom))',
        overflowY: 'auto',
        overscrollBehavior: 'contain',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <span style={{ fontFamily: mono, fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
          {t('border pack')}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label={t('close')}
          style={{
            minWidth: 48,
            minHeight: 44,
            border: '2px solid #000',
            background: '#fff',
            color: '#000',
            fontSize: 20,
            lineHeight: 1,
            cursor: 'pointer',
          }}
        >
          ×
        </button>
      </div>

      {/* Where it has come from and where it is going, at the size a man can read in a queue. */}
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          gap: 8,
          flexWrap: 'wrap',
          margin: '12px 0 2px',
          fontFamily: condensed,
          fontSize: 'clamp(1.5rem, 7.5vw, 2.4rem)',
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: '0.01em',
          textTransform: 'uppercase',
        }}
      >
        <span>{job?.from || '—'}</span>
        <span aria-hidden="true">→</span>
        <span>{job?.to || '—'}</span>
      </div>
      {job?.job_no ? (
        <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.14em', color: '#444', textTransform: 'uppercase' }}>
          {job.job_no}
        </span>
      ) : null}

      {/* The two plates the man on the gate is checking against his own screen. */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, margin: '14px 0 4px' }}>
        {plates.map((plate) => (
          <div key={plate.label} style={{ border: '2px solid #000', padding: '7px 9px 9px' }}>
            <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#333' }}>
              {plate.label}
            </span>
            <div
              style={{
                fontFamily: mono,
                fontSize: 'clamp(0.95rem, 4.6vw, 1.35rem)',
                fontWeight: 700,
                letterSpacing: '0.06em',
                lineHeight: 1.2,
                wordBreak: 'break-word',
              }}
            >
              {plate.value || '—'}
            </div>
          </div>
        ))}
      </div>

      {/* Every reference the run carries. A missing one is printed as missing. */}
      <div style={{ display: 'grid', gap: 8, marginTop: 10 }}>
        {BORDER_CODES.map((code) => {
          const value = codeOf(job, code.key);
          const has = value.length > 0;
          return (
            <button
              key={code.key}
              type="button"
              disabled={!has}
              onClick={() => (has ? onCode(code) : undefined)}
              style={{
                display: 'grid',
                gap: 2,
                width: '100%',
                padding: '9px 11px 11px',
                border: `2px solid ${has ? '#000' : '#9a9a9a'}`,
                background: has ? '#fff' : '#f2f2f2',
                color: has ? '#000' : '#666',
                textAlign: 'left',
                cursor: has ? 'pointer' : 'default',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                <span style={{ fontFamily: mono, fontSize: 10, fontWeight: 700, letterSpacing: '0.16em' }}>{code.label}</span>
                <span style={{ fontFamily: mono, fontSize: 8.6, letterSpacing: '0.1em', color: has ? '#555' : '#888', textTransform: 'lowercase' }}>
                  {has ? t(code.said) : t('not on this run')}
                </span>
                {has ? (
                  <span style={{ marginInlineStart: 'auto', fontFamily: mono, fontSize: 9, letterSpacing: '0.12em' }}>{t('square')} ›</span>
                ) : null}
              </span>
              <span
                style={{
                  fontFamily: mono,
                  fontSize: has ? 'clamp(1.1rem, 5.4vw, 1.7rem)' : '0.85rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  lineHeight: 1.2,
                  wordBreak: 'break-all',
                }}
              >
                {has ? value : t('nothing written in')}
              </span>
            </button>
          );
        })}
      </div>

      <p style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.05em', lineHeight: 1.6, color: '#333', margin: '12px 0 0' }}>
        {t('white ground on purpose — a booth reads ink, not a dark screen. turn the phone’s own brightness up; no page is allowed to do that for you. a square is a copy of the number, not the customs system’s own barcode.')}
      </p>
    </div>,
    document.body
  );
}