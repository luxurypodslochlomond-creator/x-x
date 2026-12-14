import React from 'react';
import { RR } from './roadrunnerBrand';
import { money, totalsOf } from './invoiceTotals';
import { mono } from './roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// The whole book in three figures, so a haulier can see what is owed to him
// without opening a single invoice.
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
    { key: 'paid', value: money(sums.paid), tone: '#5FBF8A' },
    { key: 'drafts', value: money(sums.draft), tone: 'rgba(245,242,234,0.74)' },
  ];

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
        gap: 10,
        marginBottom: 20,
        maxWidth: narrow ? '100%' : 600,
      }}
    >
      {figures.map((figure) => (
        <div key={figure.key} style={{ border: `1px solid ${RR.steel}`, borderRadius: 5, padding: '11px 13px' }}>
          <div
            style={{
              fontFamily: mono,
              fontSize: 9,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'rgba(245,242,234,0.64)',
            }}
          >
            {t(figure.key)}
          </div>
          <div style={{ fontFamily: mono, fontSize: narrow ? 14 : 18, fontWeight: 800, color: figure.tone, marginTop: 5 }}>
            {figure.value}
          </div>
        </div>
      ))}
    </div>
  );
}