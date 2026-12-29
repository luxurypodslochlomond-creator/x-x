import React from 'react';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE HEAD OF A SHEET ───────────────────────────────────────────────────────
// A small machine-set kicker, one very large word, one honest sentence. No mark, no
// coloured bar, no rule standing in for a heading. On a phone the name of the work
// takes the top of the glass, because that is the first thing a man should meet.
export default function SheetHead({ kicker, title, line }) {
  const { t } = useRoadrunnerLanguage();
  return (
    <header className="rr-sheet-head">
      {kicker ? <span className="rr-sheet-kicker">{t(kicker)}</span> : null}
      <h1 className="rr-sheet-title">{t(title)}</h1>
      {line ? <p className="rr-sheet-line">{t(line)}</p> : null}
    </header>
  );
}