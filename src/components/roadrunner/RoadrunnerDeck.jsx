import React from 'react';
import SignButton from './SignButton';
import { RR } from './roadrunnerBrand';
import { mono } from './roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE DECK ──────────────────────────────────────────────────────────────────
// The actions used to live in a hero card at the top of the page, under a picture of
// the road, with a second badge and a second wordmark in it. That card was the whole
// problem: it repeated the masthead, it ate a third of a phone screen before a single
// figure appeared, and it put the one thing a man actually wants — a new invoice — at
// the top of the page where a thumb cannot reach it.
//
// So the branding has gone (the masthead already says who this is) and the actions are
// where a handheld tool keeps them: a lit deck along the bottom edge, in reach of the
// thumb, on the darkest band on the page so it never competes with the numbers.
export default function RoadrunnerDeck({ narrow, editing, busy, saving, onNew, onBack, onDownload, onSave, onShare }) {
  const { t } = useRoadrunnerLanguage();
  const wide = { flex: 1, justifyContent: 'center', whiteSpace: 'normal', textAlign: 'center', lineHeight: 1.25 };

  return (
    <div
      style={{
        position: narrow ? 'fixed' : 'static',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 45,
        background: RR.cab,
        borderTop: `1px solid ${RR.neon}`,
        boxShadow: narrow ? '0 -18px 34px rgba(0,0,0,0.6)' : 'none',
      }}
    >
      <div
        style={{
          maxWidth: 1160,
          margin: '0 auto',
          padding: narrow ? '9px 12px calc(9px + env(safe-area-inset-bottom))' : '13px 18px',
          display: 'flex',
          alignItems: 'stretch',
          gap: 8,
        }}
      >
        {editing ? (
          <>
            <SignButton tone="quiet" onClick={onBack} style={{ flex: '0 0 auto', whiteSpace: 'normal' }}>
              {t('Back')}
            </SignButton>
            <SignButton tone="plate" onClick={onDownload} disabled={busy} style={wide}>
              {t(busy ? 'Making PDF…' : 'Download PDF')}
            </SignButton>
            <SignButton tone="lit" onClick={onSave} disabled={saving} style={{ ...wide, flex: 1.4 }}>
              {t(saving ? 'Saving…' : 'Save')}
            </SignButton>
          </>
        ) : (
          <>
            <SignButton tone="quiet" onClick={onShare} style={{ flex: '0 0 auto', whiteSpace: 'normal' }}>
              {t('Share')}
            </SignButton>
            <SignButton tone="lit" onClick={onNew} style={{ ...wide, padding: narrow ? '15px 18px' : '12px 22px', fontSize: narrow ? 14 : 13 }}>
              {t('New invoice')}
            </SignButton>
          </>
        )}
      </div>

      {narrow ? null : (
        <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 18px 12px', fontFamily: mono, fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: RR.faint }}>
          {t('the book')}
        </div>
      )}
    </div>
  );
}