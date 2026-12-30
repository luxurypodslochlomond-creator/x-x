import React, { forwardRef } from 'react';
import { RR } from './roadrunnerBrand';
import { mono, condensed } from './roadrunnerUi';
import { money, lineAmount, totalsOf, lineVatRate, ratesOn } from './invoiceTotals';
import { weeklyBlocks, dayOf } from './subbieWeeks';
import RoadrunnerMark from './RoadrunnerMark';
import { RoadMark } from './RoadrunnerMarks';

// ── THE ROAD TICKET ───────────────────────────────────────────────────────────
// Built off the tickets that actually go out of a haulage yard: quantity, the job
// number written into the details line, the rate, the VAT against each line, and the
// net subtotal — then net total, VAT, and the GBP total underneath. That is the shape an
// accounts department already knows how to read, so nothing has to be explained.
//
// And it is a ticket, not a letter. Solid ink slabs, a full grid you could put a ruler
// on, condensed capitals, the number stencilled across the head, and one amber line
// where the money is. Heavy duty, because the paper it stands in for is.
const ink = RR.ink;
const rule = '#1A1A1A';
const slab = '#F1ECE0';

const cap = {
  fontFamily: condensed,
  fontSize: 10.5,
  fontWeight: 800,
  letterSpacing: '0.22em',
  textTransform: 'uppercase',
  color: ink,
};

const quiet = { ...cap, color: RR.muted, letterSpacing: '0.18em' };

const cell = {
  padding: '6px 8px',
  fontSize: 11,
  color: ink,
  verticalAlign: 'top',
  borderRight: `1px solid ${rule}`,
  borderBottom: `1px solid ${rule}`,
  lineHeight: 1.45,
};

const moneyCell = {
  ...cell,
  fontFamily: mono,
  fontSize: 11,
  textAlign: 'right',
  whiteSpace: 'nowrap',
};

export const dateOf = (value) => {
  const d = dayOf(value);
  if (!d) return value ? String(value) : '—';
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
};

const shortDate = (value) => {
  const d = dayOf(value);
  if (!d) return value ? String(value) : '';
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
};

// "1 LOAD EX GLASGOW TO WOKINGHAM" — the job number sits inside the line, the way it
// does on the ticket the customer already has in their filing.
const detailLine = (job) => {
  const parts = [];
  if (job.date) parts.push(shortDate(job.date));
  if (job.job_no) parts.push(`(JOB No ${job.job_no})`);
  const head = parts.join(' ');
  const body = (job.description || '').toUpperCase();
  return [head, body].filter(Boolean).join(' - ');
};

const quantityWord = (job) => {
  const unit = (job.unit || 'service').trim();
  const qty = Number(job.quantity);
  if (!qty || qty === 1) return unit.charAt(0).toUpperCase() + unit.slice(1);
  return `${qty} ${unit}`;
};

const Foot = ({ label, value }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, padding: '5px 0', borderBottom: `1px solid ${rule}` }}>
    <span style={quiet}>{label}</span>
    <span style={{ fontFamily: mono, fontSize: 11, color: ink, whiteSpace: 'nowrap' }}>{value}</span>
  </div>
);

const InvoiceSheet = forwardRef(function InvoiceSheet({ invoice }, ref) {
  const jobs = invoice?.jobs || [];
  const totals = totalsOf(invoice);
  // A ticket can carry more than one rate — the zero-rated run abroad beside the
  // domestic one — so the VAT line only names a rate when there is a single one to name.
  const rates = ratesOn(invoice);
  const vatLabel = rates.length === 1 ? `vat ${rates[0]}%` : 'vat';
  const blocks = weeklyBlocks(jobs);
  const dated = jobs.map((job) => dayOf(job.date)).filter(Boolean).sort((a, b) => a - b);
  const dayText = (d) => d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  const period = dated.length ? `${dayText(dated[0])} — ${dayText(dated[dated.length - 1])}` : '—';

  return (
    // data-no-translate: the tongue follows the book's own words, never the sheet. A ticket
    // that a machine quietly rewrote is not a ticket anybody can be paid against — what
    // prints is what was typed, in the words it was typed in.
    <div
      ref={ref}
      data-no-translate
      style={{
        width: 780,
        background: RR.paper,
        color: ink,
        fontFamily: 'Helvetica, Arial, sans-serif',
        boxSizing: 'border-box',
        backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.02) 0px, rgba(0,0,0,0.02) 1px, transparent 1px, transparent 3px)',
      }}
    >
      {/* ── THE HEAD SLAB ────────────────────────────────────────────────────
          Fleet numbers are stencilled across the door of a cab so they can be read
          from the other side of a yard. Same here: the number is the biggest thing
          on the paper, and the rest of the head is built around it. */}
      <div style={{ background: RR.cab, padding: '18px 24px 16px', position: 'relative', overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            right: 8,
            bottom: -22,
            fontFamily: condensed,
            fontSize: 96,
            fontWeight: 800,
            letterSpacing: '-0.04em',
            lineHeight: 1,
            color: 'rgba(255,176,32,0.13)',
            whiteSpace: 'nowrap',
          }}
        >
          {invoice?.invoice_number || '—'}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative' }}>
          <div>
            <RoadrunnerMark tone="light" size={22} />
            <div style={{ ...cap, color: RR.amberDim, marginTop: 9, letterSpacing: '0.3em', fontSize: 8.5 }}>
              road ticket · haulage
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ ...cap, color: RR.amber, letterSpacing: '0.34em', fontSize: 10 }}>invoice</div>
            <div
              style={{
                fontFamily: condensed,
                fontSize: 30,
                fontWeight: 800,
                color: RR.paper,
                letterSpacing: '0.02em',
                lineHeight: 1.1,
                marginTop: 2,
              }}
            >
              {invoice?.invoice_number || '—'}
            </div>
          </div>
        </div>
      </div>

      {/* the heavy rule under the head — thick, then the amber line, the way a
          ticket is set off from what follows it */}
      <div style={{ height: 4, background: ink }} />
      <div style={{ height: 2, background: RR.amber }} />

      {/* ── WHO, AND WHEN ── */}
      <div style={{ display: 'flex', gap: 26, padding: '16px 24px 0' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={quiet}>bill to</div>
          <div style={{ fontFamily: condensed, fontSize: 15, fontWeight: 800, marginTop: 5, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            {invoice?.customer_name || '—'}
          </div>
          {invoice?.customer_address ? (
            <div style={{ fontSize: 11, color: RR.muted, marginTop: 4, whiteSpace: 'pre-line', lineHeight: 1.5 }}>
              {invoice.customer_address}
            </div>
          ) : null}
          {invoice?.customer_email ? (
            <div style={{ fontSize: 11, color: RR.muted, marginTop: 4 }}>{invoice.customer_email}</div>
          ) : null}
        </div>
        <div style={{ width: 226, flexShrink: 0 }}>
          <Foot label="period" value={period} />
          <Foot label="issued" value={dateOf(invoice?.issued_on)} />
          <Foot label="due" value={dateOf(invoice?.due_on)} />
          <Foot label="their ref" value={invoice?.customer_ref || '—'} />
        </div>
      </div>

      {/* ── THE WORK ─────────────────────────────────────────────────────────
          A full grid, ruled both ways, because this is the part somebody runs a
          finger down. Each week ends in its own subtotal, because that is how the
          money gets checked: a week at a time against the diary. */}
      <div style={{ padding: '16px 24px 0' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed', borderTop: `2px solid ${rule}` }}>
          <colgroup>
            <col style={{ width: 62 }} />
            <col />
            <col style={{ width: 78 }} />
            <col style={{ width: 48 }} />
            <col style={{ width: 94 }} />
          </colgroup>
          <thead>
            <tr>
              {['qty', 'details', 'unit price (£)', 'vat', 'net subtotal (£)'].map((heading, i) => (
                <th
                  key={heading}
                  style={{
                    ...cap,
                    fontSize: 8.5,
                    color: RR.bone,
                    background: ink,
                    textAlign: i > 1 ? 'right' : 'left',
                    padding: '7px 8px',
                    borderRight: i < 4 ? '1px solid rgba(255,255,255,0.28)' : 'none',
                  }}
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {blocks.map((block) => (
              <React.Fragment key={String(block.key)}>
                {block.jobs.map(({ job }, i) => (
                  <tr key={i}>
                    <td style={{ ...cell, fontFamily: mono, fontSize: 10 }}>{quantityWord(job)}</td>
                    <td style={cell}>
                      <span style={{ fontWeight: 700, letterSpacing: '0.01em' }}>{detailLine(job)}</span>
                      {job.goods ? (
                        <div style={{ fontSize: 9.5, color: RR.muted, marginTop: 2, lineHeight: 1.4 }}>{job.goods}</div>
                      ) : null}
                      {/* ── WHAT THE DRIVER WROTE AT THE GATE ──────────────────────
                          The note is printed on the ticket it was signed against, in the
                          record's own red, word for word. Two reasons and both are the
                          customer's: a clause nobody printed is a clause they first hear
                          about on the telephone, and a clause the software tidied up would
                          not be the sentence the driver actually stood behind. It is
                          labelled as the condition at delivery rather than as a claim by
                          the carrier — the ticket says what happened, not who owes what. */}
                      {job.condition_note ? (
                        <div style={{ fontSize: 9.5, color: RR.signRed, marginTop: 3, lineHeight: 1.45, fontWeight: 700 }}>
                          Condition at delivery: {job.condition_note}
                        </div>
                      ) : null}
                    </td>
                    <td style={moneyCell}>{money(Number(job.unit_price) || 0)}</td>
                    <td style={{ ...moneyCell, fontSize: 10 }}>{lineVatRate(job, invoice)}%</td>
                    <td style={{ ...moneyCell, fontWeight: 700 }}>{money(lineAmount(job))}</td>
                  </tr>
                ))}

                {blocks.length > 1 ? (
                  <tr>
                    <td colSpan={4} style={{ padding: '6px 8px', borderRight: `1px solid ${rule}`, borderBottom: `1px solid ${rule}`, background: slab }}>
                      <span style={{ ...cap, fontSize: 8.5 }}>week {block.label}</span>
                    </td>
                    <td style={{ ...moneyCell, fontWeight: 800, background: slab }}>{money(block.total)}</td>
                  </tr>
                ) : null}
              </React.Fragment>
            ))}

            {jobs.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ ...cell, color: RR.muted }}>
                  No jobs on this ticket yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      {/* ── THE MONEY ────────────────────────────────────────────────────────
          Net total, VAT, then the figure that matters on its own black slab. */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '0 24px' }}>
        <div style={{ width: 286, borderLeft: `1px solid ${rule}`, borderRight: `1px solid ${rule}`, borderTop: `1px solid ${rule}` }}>
          <div style={{ padding: '0 10px' }}>
            <Foot label="net total" value={money(totals.subtotal)} />
            <Foot label={vatLabel} value={money(totals.vat_amount)} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: ink, padding: '9px 10px' }}>
            <span style={{ ...cap, color: RR.amber, fontSize: 9 }}>gbp total</span>
            <span style={{ fontFamily: condensed, fontSize: 20, fontWeight: 800, color: RR.paper, letterSpacing: '0.01em' }}>
              {money(totals.total)}
            </span>
          </div>
        </div>
      </div>

      {/* ── THE SMALL PRINT THAT SAVES THE PHONE CALL ── */}
      {invoice?.notes || invoice?.payment_details ? (
        <div style={{ display: 'flex', gap: 24, padding: '16px 24px 0' }}>
          {invoice?.payment_details ? (
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={quiet}>payment details</div>
              <div style={{ fontSize: 11, marginTop: 5, whiteSpace: 'pre-line', lineHeight: 1.55, fontFamily: mono }}>{invoice.payment_details}</div>
            </div>
          ) : null}
          {invoice?.notes ? (
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={quiet}>other information</div>
              <div style={{ fontSize: 11, marginTop: 5, whiteSpace: 'pre-line', lineHeight: 1.55 }}>{invoice.notes}</div>
            </div>
          ) : null}
        </div>
      ) : null}

      {invoice?.reprice_note ? (
        <div
          style={{
            margin: '16px 24px 0',
            borderLeft: `4px solid ${RR.amber}`,
            paddingLeft: 11,
            fontSize: 10.5,
            lineHeight: 1.55,
            color: RR.muted,
          }}
        >
          {invoice.reprice_note}
        </div>
      ) : null}

      {/* ── THE TEAR LINE, AND THE NAME IT TEARS OFF AT ──────────────────────
          The foot of the ticket used to be a saltire in a box and the word scotland, with
          the product's name set in the same nine-pixel capitals as the column headings. So
          the last thing a customer saw was a flag and a filing label — the ticket ended the
          way a photocopier ends one.

          It ends the way a ticket is printed now: the book's own road mark, drawn in the
          ticket's ink, and the name lettered in the same hand it is lettered on the cab. It
          is the only place on the paper where the product signs itself, which is exactly
          what a maker's line at the foot of a document is for. The scotland line stays,
          smaller and to the right, because it is a fact about the operator and not a logo. */}
      <div
        style={{
          marginTop: 22,
          borderTop: `1px dashed ${RR.muted}`,
          padding: '12px 24px 13px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
          <RoadMark size={16} tone={ink} />
          <span className="rrf-western" style={{ fontSize: 19, lineHeight: 1, color: ink, letterSpacing: '0.01em' }}>
            roadrunner
          </span>
        </span>
        <span style={{ ...quiet, letterSpacing: '0.24em', fontSize: 8.5, textAlign: 'right' }}>
          road ticket · scotland
        </span>
      </div>
    </div>
  );
});

export default InvoiceSheet;