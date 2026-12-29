import React, { useMemo } from 'react';
import useBookSignal from '@/components/roadrunner/useBookSignal';
import { bookInvoices } from '@/components/roadrunner/bookStore';
import { knownLines, lineFromKnown } from '@/components/roadrunner/invoice/knownLines';
import { money } from '@/components/roadrunner/invoiceTotals';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono, label as labelStyle } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// A stub, not a button: the run on the top line, the money on the bottom, a cut amber edge
// on the left. The same object a ticket line is, one size smaller, so a man can see at a
// glance that tapping it puts work on the sheet.
const stub = {
  display: 'grid',
  gap: 3,
  textAlign: 'left',
  background: 'transparent',
  border: `1px solid ${RR.steel}`,
  borderLeft: `3px solid ${RR.amber}`,
  borderRadius: 3,
  padding: '8px 10px',
  cursor: 'pointer',
  color: RR.bone,
  minWidth: 0,
};

// ── A WEEK'S WORK, WITHOUT RETYPING THE RATES ─────────────────────────────────
// The lines this book has already charged for, newest first: the run on the top line, the
// rate you last agreed underneath. One tap puts it on the ticket as an ordinary line —
// editable, with the date left for him, because a line has to say the day it was driven.
// See knownLines.js for why a rate with no price on it is never remembered.
export default function RateShelf({ jobs, onChange, narrow }) {
  const { t } = useRoadrunnerLanguage();
  const version = useBookSignal();
  const known = useMemo(() => knownLines(bookInvoices.list()).slice(0, 6), [version]);
  if (!known.length) return null;

  return (
    <div style={{ display: 'grid', gap: 7, marginBottom: 14 }}>
      <span style={labelStyle}>{t('rates you have charged before')}</span>
      <div
        style={{
          display: 'grid',
          gap: 7,
          gridTemplateColumns: narrow ? '1fr' : 'repeat(auto-fill, minmax(215px, 1fr))',
        }}
      >
        {known.map((knownLine) => (
          <button
            key={knownLine.key}
            type="button"
            onClick={() => onChange([...jobs, lineFromKnown(knownLine)])}
            style={stub}
          >
            <span
              style={{
                fontFamily: condensed,
                fontSize: 14,
                letterSpacing: '0.02em',
                textTransform: 'uppercase',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {knownLine.description}
            </span>
            <span style={{ fontFamily: mono, fontSize: 11.5, letterSpacing: '0.06em', color: RR.amber }}>
              {money(knownLine.price)}
              {knownLine.unit ? <span style={{ color: RR.faint }}>{`  · ${knownLine.unit}`}</span> : null}
            </span>
          </button>
        ))}
      </div>
      <p style={{ margin: 0, fontFamily: mono, fontSize: 10, letterSpacing: '0.04em', color: RR.faint }}>
        {t('tap one to put it on the ticket at the rate you last charged — change anything on it')}
      </p>
    </div>
  );
}