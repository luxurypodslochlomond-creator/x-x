import React from 'react';
import BookMobileActions from '@/components/roadrunner/BookMobileActions';
import SignButton from './SignButton';
import { RR } from './roadrunnerBrand';
import { mono } from './roadrunnerUi';
import { money } from './invoiceTotals';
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
export default function RoadrunnerDeck({ narrow, editing, busy, saving, total, onNew, onBack, onDownload, onSave, onShare }) {
  const { t } = useRoadrunnerLanguage();
  const wide = { flex: 1, justifyContent: 'center', whiteSpace: 'normal', textAlign: 'center', lineHeight: 1.25 };
  if (narrow) return <BookMobileActions {...{ editing, busy, saving, total, onNew, onBack, onDownload, onSave, onShare }} />;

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
      {/* ── WHAT THE TICKET IS WORTH, WHERE THE THUMB ALREADY IS ──
          The totals belong at the foot of the sheet — that is where the money lands on a
          desk. But on a phone in a lay-by, a man pricing a load could not see what he had
          made the ticket worth without scrolling past every line he had just typed. So the
          figure rides on the deck, lit, and it moves as the rates are changed. */}
      {narrow && editing && Number.isFinite(total) ? (
        <div style={{ maxWidth: 1160, margin: '0 auto', padding: '9px 14px 0', display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <span style={{ flex: 1, fontFamily: mono, fontSize: 8.5, letterSpacing: '0.2em', textTransform: 'uppercase', color: RR.amberDim }}>
            {t('ticket total')}
          </span>
          <span style={{ fontFamily: mono, fontSize: 16, fontWeight: 800, letterSpacing: '-0.02em', color: RR.neon }}>{money(total)}</span>
        </div>
      ) : null}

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