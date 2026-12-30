import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';

// ── ONE SHEET, PULLED UP FROM THE BOTTOM ─────────────────────────────────────
// Everything the cab opens — a paper, a note, a trailer, the walk round — comes up in the same
// sheet, from the same edge, in the same hand. A man learns one gesture and it works four times,
// which is the whole difference between an instrument and a menu.
//
// It wears the product's own tokens rather than the cab's ground on purpose: what is inside it
// is the product's furniture (the shutter, the recorder, the nine chips), and a white card on a
// black sheet is how a page stops looking like itself.
export default function CabSheet({ title, note, onClose, children }) {
  useBodyScrollLock(true);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 95,
        display: 'flex',
        alignItems: 'flex-end',
        background: 'rgba(8,7,12,0.62)',
      }}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        style={{
          width: '100%',
          maxHeight: '88dvh',
          overflowY: 'auto',
          overscrollBehavior: 'contain',
          background: RR.panel,
          color: RR.bone,
          borderTop: `2px solid ${RR.amber}`,
          borderRadius: '10px 10px 0 0',
          padding: '13px 15px calc(22px + env(safe-area-inset-bottom))',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 10 }}>
          <span
            style={{
              fontFamily: condensed,
              fontSize: 17,
              fontWeight: 800,
              letterSpacing: '0.02em',
              textTransform: 'uppercase',
              color: RR.bone,
            }}
          >
            {title}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="close"
            style={{
              minWidth: 44,
              minHeight: 44,
              border: 'none',
              background: 'transparent',
              color: RR.faint,
              fontSize: 22,
              lineHeight: 1,
              cursor: 'pointer',
            }}
          >
            ×
          </button>
        </div>
        {note ? (
          <p style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.06em', lineHeight: 1.7, color: RR.faint, margin: '0 0 12px' }}>
            {note}
          </p>
        ) : null}
        {children}
      </div>
    </div>,
    document.body
  );
}