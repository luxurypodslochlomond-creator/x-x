import React from 'react';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE HEAD OF A SHEET ───────────────────────────────────────────────────────
// A small machine-set kicker, the door's own cut mark, one very large word, one honest
// sentence. Every working page wears this head, so the name of the work is the same size
// and the same voice wherever a man walks in the product.
export default function SheetHead({ Mark, kicker, title, line }) {
  const { t } = useRoadrunnerLanguage();
  return (
    <header className="rr-sheet-head">
      {kicker ? <span className="rr-sheet-kicker">{t(kicker)}</span> : null}
      <div className="rr-sheet-title-row">
        {Mark ? (
          <span className="rr-sheet-mark" aria-hidden="true">
            <Mark size={30} tone="currentColor" />
          </span>
        ) : null}
        <h1 className="rr-sheet-title">{t(title)}</h1>
      </div>
      {line ? <p className="rr-sheet-line">{t(line)}</p> : null}
    </header>
  );
}