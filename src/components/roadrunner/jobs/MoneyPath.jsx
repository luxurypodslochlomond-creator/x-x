import React from 'react';
import { book } from '@/components/roadrunner/bookStore';
import { money, lineAmount, totalsOf } from '@/components/roadrunner/invoiceTotals';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { dayOf } from '@/components/roadrunner/jobs/jobTraffic';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── WHERE THE MONEY IS, IN FOUR STEPS AND ONE SENTENCE ───────────────────────
// Brian, 29 December: "make sense even for an idiot." He was asking the right question, because
// the book could tell a man a job was "amber" and leave him no wiser about whether he was going
// to get paid. A lamp is a reading; it is not an answer.
//
// So this is the answer, in the order the money actually moves: the job, the price, the ticket,
// the money. Every figure on it is read off the invoice itself rather than retyped, and the
// arithmetic is printed rather than performed — one load times one rate is one amount, and the
// ticket is that amount plus VAT. If those three figures ever stop agreeing, this strip is the
// first place it shows, because it shows the working and not just the result.
//
// And then one sentence underneath it in plain words, because a row of figures is not an
// explanation. "The money is not in yet" is what a man needs at six in the morning, not a colour.
const strip = (line) => (line ? String(line.job_no || '').trim() : '');

// The ticket that bills this job. The join is the customer's own job number written on the
// invoice line, which is the only join the book has ever had — see whatsBlocking.js. Two tickets
// claiming the same job returns nothing rather than picking one, because guessing here would put
// somebody else's money on the screen.
const ticketFor = (job) => {
  if (!strip(job)) return null;
  const invoices = book.RoadrunnerInvoice.list() || [];
  const matches = invoices.filter((invoice) =>
    (invoice.jobs || []).some((line) => strip(line) === strip(job))
  );
  return matches.length === 1 ? matches[0] : null;
};

function Step({ kicker, value, note, lit }) {
  return (
    <div style={{ flex: '1 1 130px', minWidth: 0 }}>
      <div
        style={{
          fontFamily: mono,
          fontSize: 9,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: lit ? RR.amberDim : RR.faint,
        }}
      >
        {kicker}
      </div>
      <div
        style={{
          fontFamily: condensed,
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: '0.04em',
          color: lit ? RR.bone : RR.dim,
          marginTop: 2,
          overflowWrap: 'anywhere',
        }}
      >
        {value}
      </div>
      {note ? (
        <div style={{ fontFamily: mono, fontSize: 10, color: RR.faint, marginTop: 2 }}>{note}</div>
      ) : null}
    </div>
  );
}

export default function MoneyPath({ job }) {
  const { t } = useRoadrunnerLanguage();
  const invoice = ticketFor(job);
  const line = invoice
    ? (invoice.jobs || []).find((item) => strip(item) === strip(job))
    : null;

  // Nothing priced yet. Said plainly rather than left as an empty strip, because a blank space
  // beside a job reads as a fault in the book rather than as work that has not been done.
  if (!invoice || !line) {
    return (
      <div style={{ borderTop: `1px solid ${RR.steel}`, borderBottom: `1px solid ${RR.steel}`, padding: '11px 0' }}>
        <p style={{ fontFamily: condensed, fontSize: 14, letterSpacing: '0.02em', color: RR.dim, margin: 0 }}>
          {t('This job is not on an invoice yet, so there is no money on it. The work is done; the price has not been written down.')}
        </p>
      </div>
    );
  }

  const totals = totalsOf(invoice);
  const quantity = Number(line.quantity) || 0;
  const rate = Number(line.unit_price) || 0;
  const amount = lineAmount(line);
  const paid = invoice.status === 'paid';
  const sent = invoice.status === 'sent';

  // The arithmetic, written the way it is written on the ticket: the line, then the ticket.
  const working = `${quantity || 1} ${line.unit || t('load')} × ${money(rate)} = ${money(amount)}`;
  const ticketWorking = totals.vat_amount
    ? `${money(totals.subtotal)} + ${money(totals.vat_amount)} ${t('VAT')} = ${money(totals.total)}`
    : `${money(totals.subtotal)} · ${t('no VAT on this ticket')}`;

  // The one sentence. It says what has happened, what has not, and what it is worth — nothing
  // about lamps, statuses or colours, because none of those are words a man says in a yard.
  const sentence = paid
    ? t('The money is in. {total} for this ticket, and this job is {amount} of it.', { total: money(totals.total), amount: money(amount) })
    : sent
      ? t('The ticket is out and the money is not in yet. {total} is owed on it, and this job is {amount} of that.', { total: money(totals.total), amount: money(amount) })
      : t('The ticket is written but it has not gone to the customer, so nothing is owed yet. It comes to {total}.', { total: money(totals.total) });

  return (
    <div style={{ borderTop: `1px solid ${RR.steel}`, borderBottom: `1px solid ${RR.steel}`, padding: '11px 0 12px' }}>
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
        <Step kicker={t('the job')} value={job.job_no || '—'} note={dayOf(job.date_accepted)} lit />
        <Step kicker={t('the price')} value={money(amount)} note={working} lit />
        <Step
          kicker={t('the ticket')}
          value={invoice.invoice_number || '—'}
          note={ticketWorking}
          lit
        />
        <Step
          kicker={t('the money')}
          value={paid ? t('in') : sent ? t('owed') : t('not sent')}
          note={paid ? t('paid') : sent ? money(totals.total) : t('draft')}
          lit={paid}
        />
      </div>
      <p
        style={{
          fontFamily: condensed,
          fontSize: 14.5,
          letterSpacing: '0.02em',
          lineHeight: 1.35,
          color: paid ? RR.signal : RR.bone,
          margin: '10px 0 0',
        }}
      >
        {sentence}
      </p>
    </div>
  );
}