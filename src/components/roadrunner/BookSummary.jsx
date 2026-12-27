import React from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { money, totalsOf } from './invoiceTotals';
import { mono } from './roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE READOUT ──────────────────────────────────────────────────────────────
// Three figures, and nothing around them. This was three rounded cards with borders
// and a shadow, which is what a dashboard does with three numbers. An instrument does
// the opposite: it prints them on the panel, in a line, divided by hairlines, at a
// size you can read from the driver's seat. So the boxes have gone and the figures
// have grown — the only things on the strip that are allowed to be big.
export default function BookSummary({ invoices, narrow }) {
  const { t } = useRoadrunnerLanguage();
  const sums = invoices.reduce(
    (acc, invoice) => {
      const total = totalsOf(invoice).total;
      if (invoice.status === 'paid') acc.paid += total;
      else if (invoice.status === 'sent') acc.out += total;
      else acc.draft += total;
      return acc;
    },
    { paid: 0, out: 0, draft: 0 }
  );

  const figures = [
    { key: 'out there', value: money(sums.out), tone: RR.amber },
    { key: 'paid', value: money(sums.paid), tone: RR.signal },
    { key: 'drafts', value: money(sums.draft), tone: RR.signBlueLit },
  ];

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
        borderTop: `1px solid ${RR.steel}`,
        borderBottom: `1px solid ${RR.steel}`,
        marginBottom: narrow ? 20 : 26,
      }}
    >
      {figures.map((figure, index) => (
        <div
          key={figure.key}
          style={{
            padding: narrow ? '13px 0 14px' : '18px 0 19px',
            paddingLeft: index ? (narrow ? 11 : 20) : 0,
            borderLeft: index ? `1px solid ${RR.steel}` : undefined,
            minWidth: 0,
          }}
        >
          <div
            style={{
              fontFamily: mono,
              fontSize: 11,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: RR.faint,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {t(figure.key)}
          </div>
          <div
            style={{
              fontFamily: mono,
              fontSize: narrow ? 19 : 27,
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: figure.tone,
              marginTop: 7,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {figure.value}
          </div>
        </div>
      ))}
    </div>
  );
}