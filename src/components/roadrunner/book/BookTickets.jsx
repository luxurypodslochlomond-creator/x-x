import React, { useMemo } from 'react';
import SignButton from '@/components/roadrunner/SignButton';
import { moneyAtRisk } from '@/components/roadrunner/front/moneyAtRisk';
import { SkipMark } from '@/components/roadrunner/RoadrunnerMarks';
import { money } from '@/components/roadrunner/invoiceTotals';
import { dateOf } from '@/components/roadrunner/InvoiceSheet';
import { isLate, daysLate } from '@/components/roadrunner/customerTotals';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import '@/components/roadrunner/book/book-tickets.css';

// ── ONE STUB A TICKET ─────────────────────────────────────────────────────────
// What a man opens the book to find out, in the order his eye asks for it: which ticket,
// whether it has been paid, who owes it, and what it is worth. The status is a plain word in
// its own ink — a filled pill on every line makes a ledger look like a control panel, and
// this is a pile of paperwork.
//
// The arithmetic is not here and never was: the total printed is the total stored, the
// "late" reading comes from the same rule the account below uses, and the doors call the
// book's own open and remove. This file decides how a stub looks, and nothing else.
const TONE = { draft: '#6E6884', sent: '#4E8FD8', paid: '#5FB894' };
const LATE = 'rgb(var(--rr-ui-stop))';

export default function BookTickets({ invoices, narrow, confirming, onOpen, onAskDelete, onRemove }) {
  const { t } = useRoadrunnerLanguage();

  // ── NO PAPERS, NO MONEY ─────────────────────────────────────────────────────
  // Read off the rule the rest of the book already uses, not a second opinion: a ticket whose
  // customer checklist is not satisfied is a ticket with a paper missing, and it says so on
  // its own line so the figure above it can never be mistaken for money that is on its way.
  //
  // What it deliberately does not say is why a customer has not paid. The book knows what is
  // missing from its own folder; it does not know what is in somebody's accounts department,
  // and a book that guessed at that would be the one thing this product must never be.
  const heldBy = useMemo(() => {
    const { held } = moneyAtRisk({ invoices });
    return new Map(held.map((row) => [row.ticket.id, row]));
  }, [invoices]);

  return (
    <div style={{ borderTop: `1px solid ${RR.steel}` }}>
      {invoices.map((invoice) => {
        const status = invoice.status || 'draft';
        // Only a ticket that has actually gone out can be late. A draft with an old date on
        // it is unfinished, not owed.
        const late = status === 'sent' && isLate(invoice);
        const days = late ? daysLate(invoice) : 0;

        return (
          <div
            key={invoice.id}
            className="rr-ticket-row"
            style={{ gap: narrow ? 10 : 16, paddingTop: narrow ? 15 : 17, paddingBottom: narrow ? 15 : 17 }}
          >
            <div style={{ flex: '1 1 210px', minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
                <span style={{ fontFamily: mono, fontWeight: 800, fontSize: narrow ? 14 : 13.5, letterSpacing: '0.02em', color: RR.amber }}>
                  {invoice.invoice_number}
                </span>
                <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: TONE[status] || TONE.draft }}>
                  {t(status)}
                </span>
                {late ? (
                  <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: LATE }}>
                    {days === 1 ? t('1 day late') : t('{count} days late', { count: days })}
                  </span>
                ) : null}
              </div>

              <div style={{ fontSize: narrow ? 15.5 : 15, marginTop: 5, fontWeight: 700, letterSpacing: '-0.01em', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {invoice.customer_name || t('No customer yet')}
              </div>

              <div style={{ fontSize: 10.5, color: RR.faint, marginTop: 4, fontFamily: mono, letterSpacing: '0.05em' }}>
                {t('{count} jobs · issued {date}', { count: (invoice.jobs || []).length, date: dateOf(invoice.issued_on) })}
              </div>

              {heldBy.has(invoice.id) ? (
                <div style={{ fontSize: 10.5, color: RR.amberDim, marginTop: 4, fontFamily: mono, letterSpacing: '0.05em' }}>
                  {t('papers open')} · {t(heldBy.get(invoice.id).reason)}
                  {heldBy.get(invoice.id).others > 0 ? ` +${heldBy.get(invoice.id).others}` : ''}
                </div>
              ) : null}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: narrow ? 10 : 16, marginLeft: 'auto' }}>
              <span
                style={{
                  fontFamily: mono,
                  fontSize: narrow ? 18 : 17,
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  fontVariantNumeric: 'tabular-nums',
                  color: late ? LATE : RR.bone,
                }}
              >
                {money(invoice.total)}
              </span>

              <div className="rr-ticket-doors" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {confirming === invoice.id ? (
                  <>
                    <SignButton size="sm" tone="stop" onClick={() => onRemove(invoice)}>
                      {t('Delete')}
                    </SignButton>
                    <SignButton size="sm" tone="quiet" onClick={() => onAskDelete(null)}>
                      {t('Keep')}
                    </SignButton>
                  </>
                ) : (
                  <>
                    <SignButton size="sm" tone="plate" onClick={() => onOpen(invoice)}>
                      {t('Edit')}
                    </SignButton>
                    <button
                      type="button"
                      onClick={() => onAskDelete(invoice.id)}
                      title={t('Delete')}
                      aria-label={t('Delete')}
                      style={{ background: 'transparent', border: 'none', color: RR.faint, cursor: 'pointer', padding: 4, lineHeight: 0 }}
                    >
                      <SkipMark size={15} tone="currentColor" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}