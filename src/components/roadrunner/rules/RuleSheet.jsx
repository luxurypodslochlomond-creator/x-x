import React, { useEffect } from 'react';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed } from '@/components/roadrunner/roadrunnerUi';

// ── ONE LINE AT A TIME, FROM THE BOTTOM OF THE SCREEN ─────────────────────────
// The rules page was a scroll of a thousand words, which on a handset is not a page — it is
// homework. A man standing in a yard does not read eight paragraphs; he taps the one he wants
// and reads that one, and it comes up from the bottom of the screen the way every app on his
// phone does it.
//
// Nothing is hidden and nothing is reworded: the whole line is still here, one tap away. The
// page just stops saying all of it at once.
export default function RuleSheet({ open, onClose, title, Mark, children }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 90,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        background: 'rgba(11,9,16,0.5)',
      }}
    >
      <style>{'@keyframes rrf-sheet-up{from{transform:translateY(22px);opacity:.55}to{transform:translateY(0);opacity:1}}'}</style>
      <div
        onClick={(event) => event.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 560,
          maxHeight: '82vh',
          overflowY: 'auto',
          overscrollBehavior: 'contain',
          background: RR.bone,
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
          borderTop: `2px solid ${RR.birdEmber}`,
          padding: '10px 20px calc(24px + env(safe-area-inset-bottom))',
          boxShadow: '0 -24px 60px -24px rgba(0,0,0,0.7)',
          animation: 'rrf-sheet-up 180ms ease-out',
        }}
      >
        <div style={{ width: 38, height: 4, borderRadius: 2, background: 'rgba(18,19,15,0.18)', margin: '0 auto 16px' }} />
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 11 }}>
          {Mark ? <Mark size={21} tone={RR.birdEmber} /> : null}
          <h2
            style={{
              margin: 0,
              fontFamily: condensed,
              fontSize: 17,
              fontWeight: 800,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              lineHeight: 1.25,
              color: RR.ink,
            }}
          >
            {title}
          </h2>
        </div>
        <div style={{ marginTop: 12, fontSize: 15.5, lineHeight: 1.68, color: 'rgba(18,19,15,0.82)' }}>{children}</div>
        <button
          type="button"
          onClick={onClose}
          style={{
            marginTop: 20,
            width: '100%',
            fontFamily: condensed,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: '#FFF0C9',
            background: RR.cab,
            border: 'none',
            borderRadius: 8,
            padding: '15px 18px',
            cursor: 'pointer',
          }}
        >
          got it
        </button>
      </div>
    </div>
  );
}