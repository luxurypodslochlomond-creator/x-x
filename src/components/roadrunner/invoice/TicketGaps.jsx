import React from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import PaperPanel from '@/components/roadrunner/PaperPanel';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { gapsOn } from './paperReading';

// ── WHAT IS STILL BLANK, SAID BEFORE IT GOES OUT ────────────────────────────
// Not a score, not a percentage: the list of what a customer's accounts department will
// come back for, in the order it comes back. It appears once there is a ticket to check,
// and disappears when there is nothing left to say — a checklist that is always full of
// green ticks is a decoration, and this book does not print those.
//
// ── AND TAPPING A LINE TAKES HIM TO THE FIELD ───────────────────────────────
// Brian, 29 December: "all paperwork, compliance and invoice needs to be right — paperwork
// gets lost". A fault named on one screen and fixed on another is a fault that gets missed,
// so every line here is a door: tap it and the ticket scrolls to the field that clears it.
// The words are the same words; only the tappability is new.
const goTo = (key) => {
  if (typeof document === 'undefined') return;
  const node = document.querySelector(`[data-gap="${key}"]`);
  if (!node) return;
  node.scrollIntoView({ behavior: 'smooth', block: 'center' });
  if (typeof node.focus === 'function') node.focus({ preventScroll: true });
};

export default function TicketGaps({ draft }) {
  const { t } = useRoadrunnerLanguage();
  const started = String(draft?.customer_name || '').trim() || (draft?.jobs || []).length;
  if (!started) return null;

  const gaps = gapsOn(draft);
  if (!gaps.length) {
    return (
      <div style={{ fontSize: 13, lineHeight: 1.5, color: RR.dim }}>
        {t('Basic fields filled. Check the original files and the customer payment checklist. This is not a completeness guarantee.')}
      </div>
    );
  }

  return (
    <PaperPanel label={t(gaps.length === 1 ? 'one thing still blank' : '{n} things still blank', { n: gaps.length })}>
      <div style={{ display: 'grid', gap: 2 }}>
        {gaps.map((gap) => (
          <button
            key={`${gap.key}-${gap.word}`}
            type="button"
            onClick={() => goTo(gap.key)}
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 8,
              width: '100%',
              padding: '3px 0',
              background: 'transparent',
              border: 0,
              textAlign: 'left',
              cursor: 'pointer',
              fontFamily: condensed,
              fontSize: 15,
              lineHeight: 1.3,
              color: RR.bone,
            }}
          >
            <span aria-hidden="true">·</span>
            <span style={{ flex: 1, minWidth: 0, textDecoration: 'underline', textDecorationColor: 'rgba(245,242,234,0.28)', textUnderlineOffset: 3 }}>
              {t(gap.word)}
            </span>
            <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.12em', color: RR.amberDim }} aria-hidden="true">→</span>
          </button>
        ))}
      </div>
    </PaperPanel>
  );
}