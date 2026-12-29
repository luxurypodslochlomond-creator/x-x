import { book } from '@/components/roadrunner/bookStore';
import { money, lineAmount, lineVatRate, totalsOf, ratesOn } from '@/components/roadrunner/invoiceTotals';
import { weeklyBlocks, dayOf } from '@/components/roadrunner/subbieWeeks';

// ── THE TICKET AS A DOCUMENT SOMEBODY CAN EDIT ───────────────────────────────
// The PDF is the ticket as it looks, which is what a customer wants and what an
// accounts department files. This is the same ticket as a document a haulier can open
// in Word, correct a reference in, add a covering line to, and send on — because the
// office of half the people who use this book works in Word and nothing else.
//
// It is written as Word's own web format rather than a zip-wrapped .docx, because that
// opens in Word, Pages, Google Docs and LibreOffice with no library, no conversion and
// nothing to go wrong on a phone in a lay-by. What is printed is what is on the book:
// every line, every rate, the VAT on each line at the line's own rate, the papers that
// belong to it, and underneath, the job behind each line — the run, the motor, the man,
// the instructions and how far along it is. Nothing is summarised and nothing is dropped.

const esc = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const dateOf = (value) => {
  const d = dayOf(value);
  if (!d) return value ? String(value) : '—';
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
};

const shortDate = (value) => {
  const d = dayOf(value);
  if (!d) return value ? String(value) : '';
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
};

const money0 = (value) => esc(money(Number(value) || 0));

// One read of the sheet, indexed by job number, rather than a read per line: a ticket
// with thirty loads on it should not go to the book thirty times.
const sheetIndex = () => {
  const page = book.RoadrunnerJob.list({ limit: 1000 });
  const all = Array.isArray(page) ? page : page.items || [];
  return new Map(all.map((job) => [String(job.job_no || '').trim(), job]));
};

const row = (cells, style = '') => `<tr${style ? ` class="${style}"` : ''}>${cells}</tr>`;
const cell = (value, style = '') => `<td${style ? ` class="${style}"` : ''}>${value}</td>`;

export default async function downloadInvoiceWord(invoice) {
  if (!invoice) throw new Error('There is no invoice on the book to save.');

  const jobs = invoice.jobs || [];
  const totals = totalsOf(invoice);
  const rates = ratesOn(invoice);
  const vatLabel = rates.length === 1 ? `VAT ${rates[0]}%` : 'VAT';
  const blocks = weeklyBlocks(jobs);
  const documents = invoice.documents || [];
  const dated = jobs.map((job) => dayOf(job.date)).filter(Boolean).sort((a, b) => a - b);
  const period = dated.length
    ? `${dateOf(dated[0])} — ${dateOf(dated[dated.length - 1])}`
    : '—';

  const workRows = blocks
    .map((block) => {
      const lines = block.jobs
        .map(({ job }) =>
          row(
            [
              cell(esc(shortDate(job.date)), 'mono'),
              cell(esc(job.job_no), 'mono'),
              cell(
                `${esc(job.description || '')}${job.goods ? `<br><span class="small">${esc(job.goods)}</span>` : ''}`
              ),
              cell(esc(`${Number(job.quantity) || ''} ${job.unit || ''}`.trim()), 'mono'),
              cell(money0(job.unit_price), 'num'),
              cell(esc(`${lineVatRate(job, invoice)}%`), 'num'),
              cell(money0(lineAmount(job)), 'num strong'),
            ]
          )
        )
        .join('');

      const subtotal =
        blocks.length > 1
          ? row(
              `${cell(`<span class="label">Week ${esc(block.label)}</span>`, 'shade')}${cell('', 'shade')}${cell('', 'shade')}${cell('', 'shade')}${cell('', 'shade')}${cell('', 'shade')}${cell(money0(block.total), 'num strong shade')}`
            )
          : '';

      return lines + subtotal;
    })
    .join('');

  const papers = documents.length
    ? documents
        .map(
          (doc) =>
            row(
              `${cell(esc(doc.name || 'a paper'))}${cell(esc(doc.job_no || '—'), 'mono')}${cell(esc(doc.added_on ? dateOf(doc.added_on) : '—'), 'mono')}`
            )
        )
        .join('')
    : row(cell('No papers attached to this ticket.', 'small'));

  // ── THE WORK BEHIND EACH LINE ─────────────────────────────────────────────
  // An invoice line is a price. The job behind it is the day: where it came from,
  // where it went, which motor, which hand, what the driver was told. It travels with
  // the document so that whoever picks the ticket up in March has the whole of it and
  // not a row of figures.
  const sheets = sheetIndex();
  const behind = jobs
    .map((line) => {
      const job = line.job_no ? sheets.get(String(line.job_no).trim()) : null;
      if (!job) return '';
      const facts = [
        ['from', job.from],
        ['to', job.to],
        ['via', job.via],
        ['wagon', job.vehicle_reg],
        // The other half of the load. A customer querying which trailer carried what is
        // answered off the invoice rather than off a phone that may be in a different cab.
        ['trailer', job.trailer_reg],
        ['driver', job.driver],
        ['accepted', job.date_accepted ? dateOf(job.date_accepted) : ''],
        ['instructions', job.special_instructions],
        ['customer requirements', job.custom_requirements],
      ].filter(([, value]) => String(value || '').trim());

      const ticks = [
        job.pod_returned || job.pod ? 'POD returned' : 'POD outstanding',
        job.invoice_sent ? 'invoice sent' : 'invoice not sent',
        job.invoice_paid ? 'paid' : 'not paid',
      ].join(' · ');

      return `<p class="behind"><b>${esc(job.job_no || 'job')}</b>${line.description ? ` — ${esc(line.description)}` : ''}<br>
${facts.map(([label, value]) => `<span class="label">${esc(label)}</span> ${esc(value)}`).join('<br>')}
${facts.length ? '<br>' : ''}<span class="label">state</span> ${esc(ticks)}</p>`;
    })
    .filter(Boolean)
    .join('');

  const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="utf-8">
<title>${esc(invoice.invoice_number || 'Invoice')} — ${esc(invoice.customer_name || '')}</title>
<!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom></w:WordDocument></xml><![endif]-->
<style>
@page { size: A4; margin: 16mm 14mm; }
body { font-family: Arial, Helvetica, sans-serif; font-size: 10pt; color: #1a1612; margin: 0; }
h1 { font-size: 20pt; margin: 0; letter-spacing: -0.02em; }
h2 { font-size: 10pt; text-transform: uppercase; letter-spacing: 0.16em; margin: 18pt 0 4pt; border-bottom: 1.5pt solid #1a1612; padding-bottom: 2pt; }
table { border-collapse: collapse; width: 100%; }
td, th { border: 0.5pt solid #8a8478; padding: 3pt 4pt; vertical-align: top; font-size: 9pt; }
th { background: #1a1612; color: #f4efe4; text-align: left; font-size: 7.5pt; text-transform: uppercase; letter-spacing: 0.1em; }
th.num, td.num { text-align: right; white-space: nowrap; }
.mono { font-family: 'Courier New', monospace; font-size: 8.5pt; }
.small { font-size: 8pt; color: #6b6258; }
.strong { font-weight: bold; }
.shade { background: #efe7d6; }
.label { font-size: 7.5pt; text-transform: uppercase; letter-spacing: 0.1em; color: #6b6258; }
.head { width: 100%; border: 0; margin-bottom: 6pt; }
.head td { border: 0; padding: 0; }
.headline { background: #1a1612; color: #f4efe4; padding: 10pt 12pt; }
.headline .kicker { font-size: 7.5pt; letter-spacing: 0.24em; text-transform: uppercase; color: #ffd447; }
.headline .number { font-size: 22pt; font-weight: bold; letter-spacing: 0.01em; }
.total { background: #1a1612; color: #f4efe4; font-size: 13pt; font-weight: bold; }
.behind { font-size: 8.5pt; line-height: 1.5; margin: 0 0 7pt; padding-bottom: 6pt; border-bottom: 0.5pt solid #d6d0c1; }
.foot { margin-top: 14pt; border-top: 0.5pt dashed #8a8478; padding-top: 5pt; font-size: 7.5pt; letter-spacing: 0.16em; text-transform: uppercase; color: #6b6258; }
</style>
</head>
<body>

<table class="head"><tr>
  <td style="width:62%">
    <div class="headline">
      <div class="kicker">Roadrunner · road ticket · haulage</div>
      <div class="number">${esc(invoice.invoice_number || '—')}</div>
    </div>
  </td>
  <td style="width:38%; padding-left: 12pt; vertical-align: top;">
    <p style="margin:0 0 2pt;"><span class="label">period</span> ${esc(period)}</p>
    <p style="margin:0 0 2pt;"><span class="label">issued</span> ${esc(dateOf(invoice.issued_on))}</p>
    <p style="margin:0 0 2pt;"><span class="label">due</span> ${esc(dateOf(invoice.due_on))}</p>
    <p style="margin:0;"><span class="label">their ref</span> ${esc(invoice.customer_ref || '—')}</p>
  </td>
</tr></table>

<h2>Bill to</h2>
<p style="margin:0;"><b style="font-size:11pt;">${esc(invoice.customer_name || '—')}</b>
${invoice.customer_address ? `<br>${esc(invoice.customer_address).replace(/\n/g, '<br>')}` : ''}
${invoice.customer_email ? `<br>${esc(invoice.customer_email)}` : ''}</p>

<h2>The work</h2>
<table>
  <tr>
    <th style="width:12%">Date</th>
    <th style="width:11%">Job no</th>
    <th>Details</th>
    <th class="num" style="width:10%">Qty</th>
    <th class="num" style="width:12%">Rate</th>
    <th class="num" style="width:8%">VAT</th>
    <th class="num" style="width:13%">Amount</th>
  </tr>
  ${workRows || row(cell('No jobs on this ticket yet.', 'small'))}
</table>

<table style="margin-top:6pt;">
  <tr>
    <td style="border:0; width:58%"></td>
    <td style="border:0; padding:0;">
      <table>
        <tr>${cell('Net total')}${cell(money0(totals.subtotal), 'num')}</tr>
        <tr>${cell(esc(vatLabel))}${cell(money0(totals.vat_amount), 'num')}</tr>
        <tr class="total">${cell('Total')}${cell(money0(totals.total), 'num')}</tr>
      </table>
    </td>
  </tr>
</table>

${invoice.payment_details ? `<h2>Payment details</h2><p class="mono" style="margin:0; white-space:pre-line;">${esc(invoice.payment_details)}</p>` : ''}
${invoice.notes ? `<h2>Other information</h2><p style="margin:0; white-space:pre-line;">${esc(invoice.notes)}</p>` : ''}
${invoice.reprice_note ? `<h2>What changed</h2><p style="margin:0;">${esc(invoice.reprice_note)}</p>` : ''}

<h2>Papers with this ticket</h2>
<table>
  <tr><th>Paper</th><th style="width:18%">Job no</th><th class="num" style="width:18%">Attached</th></tr>
  ${papers}
</table>
<p class="small" style="margin-top:4pt;">The papers themselves are held privately with the book and are opened from it, so this document names them without carrying the photographs.</p>

${behind ? `<h2>The work behind each line</h2>${behind}` : ''}

<div class="foot">Roadrunner · the book · ${esc(invoice.invoice_number || '')}</div>
</body></html>`;

  const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${(invoice.invoice_number || 'roadrunner-invoice').replace(/[^a-z0-9._-]+/gi, '-')}.doc`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}