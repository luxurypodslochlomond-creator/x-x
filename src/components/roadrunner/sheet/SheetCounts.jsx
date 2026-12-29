import React from 'react';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE TALLY ─────────────────────────────────────────────────────────────────
// Three figures and the words under them, printed as a counter is printed. This
// replaces the moulded black dash that sat here: a dark plastic panel with glowing
// lenses, bolted inside a paper page. It was the loudest seam in the product — the
// piece of somebody else's software in the room — and it said nothing the three
// numbers do not say on their own.
const ROWS = [
  { key: 'red', word: 'POD outstanding' },
  { key: 'amber', word: 'work in hand' },
  { key: 'green', word: 'paid' },
];

export default function SheetCounts({ counts = {}, crew = [] }) {
  const { t } = useRoadrunnerLanguage();

  return (
    <>
      <div className="rr-counts">
        {ROWS.map(({ key, word }) => {
          const value = Number(counts[key] || 0);
          return (
            <div key={key} className={`rr-count${key === 'red' && value > 0 ? ' is-stop' : ''}`}>
              <span className="rr-count-n">{String(value).padStart(2, '0')}</span>
              <span className="rr-count-w">{t(word)}</span>
            </div>
          );
        })}
      </div>

      {/* One line per hand, and only when more than one hand is named on the sheet. A
          one-truck book keeps exactly the three figures it has always had. */}
      {crew.length ? (
        <div className="rr-crew">
          {crew.map((row) => (
            <div key={row.name || 'unnamed'} className="rr-crew-row">
              <span className="rr-crew-name">{row.name || t('unnamed')}</span>
              <span className="rr-crew-n">
                {`${t('POD')} ${row.counts.red} · ${t('invoice')} ${row.counts.amber} · ${t('paid')} ${row.counts.green}`}
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </>
  );
}