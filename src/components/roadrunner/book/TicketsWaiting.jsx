import React from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { gapsOn } from '@/components/roadrunner/invoice/paperReading';
import { totalsOf, money } from '@/components/roadrunner/invoiceTotals';

// ── EVERY TICKET WITH SOMETHING MISSING, IN ONE LIST ────────────────────────
// Brian, 29 December: "paperwork gets lost — it's your zero bullshit zero headache chance".
//
// Each ticket already names its own gaps when it is opened. That is no use to a man who does
// not know which ticket to open: the fault has to be findable from the outside, in one list he
// can work down, or it is found by the customer's accounts department three weeks later.
//
// So this is the whole book, read with the same function the ticket itself uses (gapsOn), and
// nothing else is added to it. No score, no percentage, no prediction of who will pay: which
// ticket, who owes it, what is missing, and what it is worth when the gaps are shut.
//
// Tickets that have already gone out come first, because those are the ones a customer is
// looking at right now; then drafts, oldest first. A ticket that has not been started — no
// customer and no line — is not a fault yet, so it is left alone.
const started = (invoice) =>
  Boolean(String(invoice?.customer_name || '').trim()) || (invoice?.jobs || []).length > 0;

const rank = (invoice) => (invoice.status === 'sent' ? 0 : invoice.status === 'paid' ? 2 : 1);

export default function TicketsWaiting({ invoices = [], onOpen }) {
  const { t } = useRoadrunnerLanguage();

  const rows = invoices
    .filter((invoice) => invoice.status !== 'paid' && started(invoice))
    .map((invoice) => ({ invoice, gaps: gapsOn(invoice) }))
    .filter((row) => row.gaps.length)
    .sort((a, b) => {
      const byState = rank(a.invoice) - rank(b.invoice);
      if (byState) return byState;
      return String(a.invoice.issued_on || '').localeCompare(String(b.invoice.issued_on || ''));
    });

  if (!rows.length) return null;

  const held = rows.reduce((sum, row) => sum + (Number(totalsOf(row.invoice).total) || 0), 0);

  return (
    <div
      style={{
        marginTop: 14,
        border: `1px solid ${RR.steel}`,
        borderLeft: `3px solid ${RR.amber}`,
        borderRadius: 3,
        padding: '11px 12px 4px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 6 }}>
        <span style={{ flex: 1, fontFamily: mono, fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: RR.faint }}>
          {t('waiting on paperwork')}
        </span>
        <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: RR.amber }}>
          {rows.length === 1 ? t('1 ticket') : t('{n} tickets', { n: rows.length })}
        </span>
      </div>

      <div style={{ fontFamily: condensed, fontSize: 13.5, lineHeight: 1.45, color: RR.dim, marginBottom: 8 }}>
        {t('{amount} that cannot go out until these are shut.', { amount: money(held) })}
      </div>

      <div style={{ display: 'grid' }}>
        {rows.map(({ invoice, gaps }) => {
          const shown = gaps.slice(0, 2).map((gap) => gap.word);
          const more = gaps.length - shown.length;
          return (
            <button
              key={invoice.id || invoice.invoice_number}
              type="button"
              onClick={() => onOpen(invoice)}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 9,
                width: '100%',
                padding: '8px 0',
                background: 'transparent',
                border: 0,
                borderTop: `1px solid ${RR.steel}`,
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <span style={{ flex: 1, minWidth: 0 }}>
                <span
                  style={{
                    display: 'block',
                    fontFamily: condensed,
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    color: RR.bone,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {invoice.invoice_number || t('a ticket with no number')}
                  {invoice.customer_name ? ` · ${invoice.customer_name}` : ''}
                </span>
                <span style={{ display: 'block', fontSize: 12.5, lineHeight: 1.45, color: RR.dim, marginTop: 2 }}>
                  {shown.join(' · ')}
                  {more > 0 ? ` · ${t('{n} more', { n: more })}` : ''}
                </span>
              </span>
              <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.06em', color: RR.faint, flexShrink: 0, marginTop: 3 }}>
                {money(totalsOf(invoice).total)}
              </span>
            </button>
          );
        })}
      </div>

      <div style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.12em', textTransform: 'uppercase', color: RR.faint, padding: '8px 0 9px' }}>
        {t('tap one and the ticket takes you to the field')}
      </div>
    </div>
  );
}