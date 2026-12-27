import React, { useRef, useState } from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { btnQuiet, mono, label, panel } from './roadrunnerUi';
import { money } from './invoiceTotals';
import InvoicePreview from './InvoicePreview';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE ORIGINAL, AND THE ONE THAT REPLACED IT ──────────────────────────────
// An invoice that can only be seen as it is now cannot be argued with. Every time a
// saved ticket is edited, the version being replaced is kept whole, so the figures
// that were first sent can always be produced — and the change can be stated as a
// figure rather than described in words.
const keptOn = (iso) => {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export default function InvoiceVersions({ revisions = [], currentTotal = 0, narrow }) {
  const { t } = useRoadrunnerLanguage();
  const [openId, setOpenId] = useState(null);
  const sheetRef = useRef(null);

  const open = revisions.find((rev) => rev.id === openId) || null;
  // newest first from the book, so the last one in the list is the original
  const original = revisions.length ? revisions[revisions.length - 1] : null;
  const moved = original ? Number(currentTotal || 0) - Number(original.total || 0) : 0;

  return (
    <div style={{ ...panel, padding: narrow ? 13 : 18, marginTop: 22 }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 10,
          justifyContent: 'space-between',
          alignItems: 'baseline',
          marginBottom: 12,
        }}
      >
        <span style={label}>{t('kept versions')}</span>
        {original ? (
          <span style={{ fontFamily: mono, fontSize: 11, color: RR.dim }}>
            {t('original {original} → now {current}', { original: money(original.total), current: money(currentTotal) })}
            <span
              style={{
                marginLeft: 8,
                color: moved === 0 ? RR.faint : moved > 0 ? RR.amber : '#7FD1A0',
              }}
            >
              {moved === 0 ? t('no change') : `${moved > 0 ? '+' : '−'}${money(Math.abs(moved))}`}
            </span>
          </span>
        ) : null}
      </div>

      {revisions.length === 0 ? (
        <div style={{ fontSize: 12, color: RR.faint, lineHeight: 1.6 }}>
          {t('Nothing kept yet. Change a rate or a job and save, and the version you replace is kept here whole — so the original can always be produced, and nobody has to take anybody’s word for what it said.')}
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 6 }}>
          {revisions.map((rev) => {
            const count = (rev.jobs || []).length;
            return (
              <div
                key={rev.id}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 10,
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  border: `1px solid ${RR.steel}`,
                  borderRadius: 4,
                  padding: '7px 10px',
                }}
              >
                <span style={{ fontFamily: mono, fontSize: 11.5, color: RR.bone }}>
                  {keptOn(rev.saved_on)}
                  <span style={{ color: RR.faint }}>
                    {' '}
                    · {t('{count} jobs', { count })}
                  </span>
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontFamily: mono, fontSize: 12, fontWeight: 700 }}>
                    {money(rev.total)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setOpenId(openId === rev.id ? null : rev.id)}
                    style={{ ...btnQuiet, padding: '5px 10px', fontSize: 11.5 }}
                  >
                    {t(openId === rev.id ? 'close' : 'see it')}
                  </button>
                </span>
              </div>
            );
          })}
        </div>
      )}

      {open ? (
        <div style={{ marginTop: 14 }}>
          <div style={{ ...label, marginBottom: 8 }}>
            {t('the version replaced on {date} — exactly as it stood', { date: keptOn(open.saved_on) })}
          </div>
          <div key={open.id}>
            <InvoicePreview sheetRef={sheetRef} invoice={open} />
          </div>
        </div>
      ) : null}
    </div>
  );
}