import React from 'react';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE ONE CONTROL IN THE SIGN ───────────────────────────────────────────────
// The handset's six-door rail is gone. It was a row of marks on a plate, then a pill of
// glass, then an ink plate with a travelling light — three tries at the same borrowed
// object, and every one of them read as an app's tab bar. A book does not have a tab
// bar. It has a contents page, and one word on the cover that takes you to it.
//
// So: three ruled lines and the word. Nothing else. The lamp that used to sit on the
// digest door is a single dot on this control, and it only burns when something in the
// book actually needs him — the one signal the product ever had, kept.
export default function SheetIndexButton({ open, onOpen, signal }) {
  const { t } = useRoadrunnerLanguage();
  return (
    <button
      type="button"
      className="rr-index-button"
      onClick={onOpen}
      aria-expanded={open}
      aria-label={t('contents')}
      title={t('contents')}
    >
      <span className="rr-index-rule" aria-hidden="true"><i /><i /><i /></span>
      <span className="rr-index-word">{t('index')}</span>
      {signal ? <span className="rr-index-dot" aria-hidden="true" /> : null}
    </button>
  );
}