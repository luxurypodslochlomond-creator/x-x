import React from 'react';
import { book } from '@/components/roadrunner/bookStore';
import { money, lineAmount, totalsOf } from '@/components/roadrunner/invoiceTotals';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { dayOf } from '@/components/roadrunner/jobs/jobTraffic';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE PAPERS COME FIRST AND THE MONEY COMES LAST ───────────────────────────
// Brian, 29 December: "worried money taking over here… if you don't have the relevant paperwork,
// zero loss, cowboys don't get paid." He is right, and it is the whole argument of the product:
// a haulier is not short of work, he is short of proof. A customer who is asked for money with
// no signed paper in the file does not argue about the rate, he simply does not pay — and the
// man who did the work has no answer, because the answer was a piece of paper and it is not
// there.
//
// So the order on this strip is the order of the argument, not the order of the ledger:
// THE PAPER, the price, the ticket, the money. A job with no POD is shown as a job with no POD
// before it is shown as a job worth four hundred pounds, because until the paper exists the
// four hundred pounds is a hope. Money is the last thing on the line and the smallest thing on
// it, which is the truth about a good week: the money follows.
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

function Step({ kicker, value, note, lit, tone }) {
  const ink = tone || (lit ? RR.bone : RR.dim);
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
          color: ink,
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

  // ── THE PAPER, READ OFF THE JOB'S OWN TICKS ────────────────────────────────
  // Nothing is stored here that could disagree with the sheet. The tick is the man's own
  // statement that the signed paper is in, and the picture finding is the one the driver was
  // already shown at the shutter.
  const fault = Array.isArray(job?.pod?.faults) ? job.pod.faults[0] : '';
  const paper = !job?.pod_returned
    ? { value: t('no POD'), tone: RR.amberDim, note: t('the signed paper is not in the file') }
    : fault
      ? { value: t('POD in, may not read'), tone: RR.amberDim, note: fault }
      : { value: t('POD in'), tone: RR.signal, note: t('signed and in the file') };

  // Nothing priced yet. Said plainly rather than left as an empty strip, because a blank space
  // beside a job reads as a fault in the book rather than as work that has not been done.
  if (!invoice || !line) {
    return (
      <div style={{ borderTop: `1px solid ${RR.steel}`, borderBottom: `1px solid ${RR.steel}`, padding: '11px 0' }}>
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <Step kicker={t('the paper')} value={paper.value} note={paper.note} tone={paper.tone} lit />
          <Step kicker={t('the price')} value={t('not priced')} note={t('no invoice yet')} />
        </div>
        <p style={{ fontFamily: condensed, fontSize: 14.5, letterSpacing: '0.02em', lineHeight: 1.35, color: RR.bone, margin: '10px 0 0' }}>
          {job?.pod_returned
            ? t('The paper is in, but the work has not been priced, so there is no money on it yet. Put the job on an invoice and it will be owed.')
            : t('There is no POD on this job, so there is nothing yet to prove the load was delivered. No paper, no pay — write the price down, but the money is not coming until the signed sheet is in the file.')}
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

  // The one sentence. Papers lead it whenever the papers are the reason, because that is the
  // honest order of causes and the only one a man can act on at six in the morning.
  const sentence = paid
    ? t('The money is in. {total} for this ticket, and this job is {amount} of it.', { total: money(totals.total), amount: money(amount) })
    : !job?.pod_returned
      ? t('The ticket is written but the POD is not in the file. A customer asked for money with no proof of delivery can refuse it, so {total} is not owed until that signed sheet is in.', { total: money(totals.total) })
      : sent
        ? t('The paper is in and the ticket is out. {total} is owed on it and the money is not in yet — this job is {amount} of that.', { total: money(totals.total), amount: money(amount) })
        : t('The paper is in, so this can be paid. The ticket has not gone to the customer yet, and it comes to {total}.', { total: money(totals.total) });

  return (
    <div style={{ borderTop: `1px solid ${RR.steel}`, borderBottom: `1px solid ${RR.steel}`, padding: '11px 0 12px' }}>
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
        <Step kicker={t('the paper')} value={paper.value} note={paper.note} tone={paper.tone} lit />
        <Step kicker={t('the price')} value={money(amount)} note={working} lit />
        <Step kicker={t('the ticket')} value={invoice.invoice_number || '—'} note={ticketWorking} lit />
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