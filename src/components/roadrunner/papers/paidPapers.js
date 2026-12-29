// ── WHAT ACTUALLY HOLDS THE MONEY ─────────────────────────────────────────────
// Brian, 29 December: "invoices don't get paid until all paperwork in apparently...
// legal crazy for truckers... James is dealing in Europe and all legal beyond any law
// customs etc." He is right, and it is worth writing down exactly why, because it is the
// single most expensive thing a small haulier does not know.
//
// An invoice is not a demand for money. It is a claim, and a claim is only worth what
// stands behind it. In road haulage there are four separate things that can hold a
// perfectly good invoice, and they are held by four different people:
//
//   1. THE SIGNATURE. Almost no customer pays against an invoice; they pay against the
//      proof that the load arrived as described. For international carriage that is the
//      CMR consignment note with the consignee's signature and stamp — the CMR Convention
//      (1956) is a treaty, and the note is the evidence of the contract of carriage.
//      Since the 2008 Additional Protocol (in force 2011) an electronic CMR is legally
//      equivalent to paper, so a photographed eCMR is not a lesser document.
//
//   2. THE CUSTOMS DISCHARGE. A line carrying a T1, an MRN or a transit reference is a
//      movement that was under customs control. T1 transit has to be discharged at the
//      office of destination, and an undischarged movement becomes duty and VAT payable
//      — by the person named on it. That is why an invoice for a transit load without the
//      customs paperwork behind it is not merely slow, it is exposed.
//
//   3. THE VAT WORDING. A haulage service supplied to a business in another country is
//      outside the supplier's VAT under the place-of-supply rule for services (Article 44
//      of the VAT Directive 2006/112/EC). The invoice must say so — "reverse charge" — and
//      carry both parties' VAT numbers. An invoice showing zero with no wording is not a
//      valid VAT invoice, and the customer's own VAT deduction is at risk, which is a very
//      fast way to have it sent back.
//
//   4. THE FORM. Since 2026 a growing list of countries will not accept a PDF at all:
//      Belgium (B2B, since Jan 2026), Poland (KSeF, from Feb 2026), France (receiving for
//      all from Sept 2026), Greece, Italy, Romania. Germany has required every business to
//      be able to RECEIVE a structured e-invoice since Jan 2025, and to issue from 2027.
//      From 1 July 2030 the EU requires intra-EU B2B invoices to be EN 16931 structured
//      e-invoices. Peppol is one way to send one; the standard is the law.
//
//   5. THE TERM. The EU baseline is Directive 2011/7/EU: 60 days between businesses, 30
//      for public bodies. France already caps road freight at 30 days from invoice date.
//      Interest and a fixed compensation sum are claimable once the term passes — but only
//      if the term was on the invoice in the first place.
//
// Nothing here is advice about money or law. Every line is a check against what is already
// written on the ticket, and the book says what it can see and what it cannot. That is the
// only honest way to do this: a haulier can check every word of it himself.

const POD = /pod|proof of delivery|delivery note/i;
const CMR = /\bcmr\b/i;
const CUSTOMS = /\bt1\b|\bmrn\b|transit|export declaration/i;
const REVERSE = /reverse charge|article 44|art\.?\s*44|outside the scope/i;

const anyName = (papers, pattern) => (papers || []).some((paper) => pattern.test(paper?.name || ''));
const today = () => new Date().toISOString().slice(0, 10);

const daysLate = (invoice) => {
  const due = invoice?.due_on ? String(invoice.due_on).slice(0, 10) : '';
  if (!due || due >= today()) return 0;
  const ms = new Date(`${today()}T00:00:00Z`) - new Date(`${due}T00:00:00Z`);
  return Math.max(0, Math.round(ms / 86400000));
};

export function heldForPapers({ invoice, papers, jobs = [] }) {
  const out = [];
  const list = papers || [];
  const lines = jobs || [];

  const hasPod = anyName(list, POD);
  const hasCmr = anyName(list, CMR);
  const customsLine = lines.find((line) => CUSTOMS.test(`${line?.goods || ''} ${line?.description || ''}`));
  const linked = list.some((paper) => paper?.job_no);

  if (!hasPod) {
    out.push({
      key: 'pod',
      stops: true,
      title: 'No signed POD on here',
      why: 'Almost nobody pays against an invoice. They pay against the signature — for a run abroad, the CMR copy the consignee signed and stamped. No signature means it waits in a query queue, not a payment run.',
      doThis: 'Photograph the signed note at the gate, before you leave the yard.',
    });
  }

  if (customsLine && !hasCmr) {
    out.push({
      key: 'cmr',
      stops: true,
      title: 'A customs reference with no CMR',
      why: 'A line carrying a T1, an MRN or a transit reference is a movement under customs control. The CMR is the treaty document that proves the carriage, and an undischarged transit becomes duty and VAT payable by the person named on it.',
      doThis: 'Attach the CMR — an eCMR counts, it has been legally equivalent to paper since 2011.',
    });
  }

  if (Number(invoice?.vat_rate) === 0 && !REVERSE.test(`${invoice?.notes || ''} ${invoice?.reprice_note || ''}`)) {
    out.push({
      key: 'vat',
      stops: true,
      title: 'Zero VAT with no reverse-charge wording',
      why: 'A haulage service to a business in another country is outside your VAT under Article 44, and the invoice has to say so. Zero with no wording is not a valid VAT invoice, and it puts the customer\'s own VAT deduction at risk — which is the fastest way to have it sent back.',
      doThis: 'Print "Reverse charge — VAT to be accounted for by the recipient", and both VAT numbers.',
    });
  }

  if (hasPod && lines.length && !linked) {
    out.push({
      key: 'unlinked',
      stops: false,
      title: 'The papers are not tied to a load',
      why: 'One POD on a ticket with several loads proves one load. Until it says which line it belongs to, the whole ticket can be held over one line.',
      doThis: 'Choose the load under each paper.',
    });
  }

  if (!invoice?.customer_ref) {
    out.push({
      key: 'ref',
      stops: false,
      title: 'No customer reference',
      why: 'Their accounts team matches on their own purchase order or job number. Without it your invoice sits with the ones nobody can place.',
      doThis: 'Put their reference on the ticket.',
    });
  }

  if (!invoice?.payment_details) {
    out.push({
      key: 'pay',
      stops: false,
      title: 'Nothing on it says how to pay',
      why: 'One email asking for bank details is a week of the term gone.',
      doThis: 'Add the account name, sort code and number.',
    });
  }

  if (!invoice?.due_on) {
    out.push({
      key: 'due',
      stops: false,
      title: 'No due date',
      why: 'A ticket with no date on it can never be late, so nothing can be chased and no interest can be claimed.',
      doThis: 'Set the day the money is due.',
    });
  }

  const late = daysLate(invoice);
  if (late > 0) {
    out.push({
      key: 'late',
      stops: false,
      title: `${late} ${late === 1 ? 'day' : 'days'} past due`,
      why: 'Under the Late Payment Directive a business can claim interest and a fixed sum once the agreed term passes — but only because the term was written on the invoice.',
      doThis: 'Send a demand quoting the due date and the days.',
    });
  }

  return out;
}

export const STOPPING = (findings) => (findings || []).filter((finding) => finding.stops).length;