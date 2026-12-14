import React, { forwardRef } from 'react';
import { RR } from './roadrunnerBrand';
import { mono } from './roadrunnerUi';
import { money, lineAmount, totalsOf } from './invoiceTotals';
import { weeklyBlocks, dayOf } from './subbieWeeks';
import RoadrunnerMark from './RoadrunnerMark';

const ink = RR.ink;

const head = {
  fontFamily: mono,
  fontSize: 9,
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
  color: ink,
};

const smallHead = {
  fontFamily: mono,
  fontSize: 8.5,
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  color: RR.muted,
};

const cell = {
  padding: '5px 8px',
  fontSize: 11.5,
  color: ink,
  verticalAlign: 'top',
  borderBottom: `1px solid ${RR.hair}`,
};

export const dateOf = (value) => {
  const d = dayOf(value);
  if (!d) return value ? String(value) : '—';
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
};

const TotalRow = ({ label, value, strong }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', borderBottom: `1px solid ${RR.hair}` }}>
    <span style={smallHead}>{label}</span>
    <span style={{ fontFamily: mono, fontSize: strong ? 13 : 11.5, fontWeight: strong ? 700 : 400 }}>{value}</span>
  </div>
);

const InvoiceSheet = forwardRef(function InvoiceSheet({ invoice }, ref) {
  const jobs = invoice?.jobs || [];
  const totals = totalsOf(invoice);
  const blocks = weeklyBlocks(jobs);
  const dated = jobs.map((job) => dayOf(job.date)).filter(Boolean).sort((a, b) => a - b);
  const dayText = (d) => d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  const period = dated.length ? `${dayText(dated[0])} — ${dayText(dated[dated.length - 1])}` : '—';

  return (
    <div
      ref={ref}
      style={{
        width: 780,
        background: RR.paper,
        color: ink,
        fontFamily: 'Helvetica, Arial, sans-serif',
        border: `1px solid ${RR.hair}`,
        boxSizing: 'border-box',
        backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.016) 0px, rgba(0,0,0,0.016) 1px, transparent 1px, transparent 3px)',
      }}
    >
      {/* ── THE CAB ──────────────────────────────────────────────────────────
          The number set enormous and hollow behind the band, the way a fleet
          number is stencilled on a door — it is the one thing on the page that
          should be readable from across a yard. */}
      <div style={{ background: RR.cab, padding: '17px 24px', position: 'relative', overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            right: 10,
            top: -16,
            fontFamily: mono,
            fontSize: 78,
            fontWeight: 800,
            letterSpacing: '-0.05em',
            lineHeight: 1,
            color: 'rgba(255,176,32,0.10)',
            whiteSpace: 'nowrap',
          }}
        >
          {invoice?.invoice_number || '—'}
        </div>

        <div style={{ display: 'flex', gap: 6, marginBottom: 14, position: 'relative' }}>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <span
              key={i}
              style={{ width: 6, height: 6, borderRadius: '50%', background: i % 3 === 0 ? RR.amber : RR.amberDim }}
            />
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', position: 'relative' }}>
          <div>
            <RoadrunnerMark tone="light" size={20} />
            <div style={{ ...smallHead, color: RR.amberDim, marginTop: 8, letterSpacing: '0.24em' }}>
              haulage · scotland
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ ...smallHead, color: RR.amber }}>invoice</div>
            <div style={{ fontFamily: mono, fontSize: 18, fontWeight: 800, color: RR.paper, letterSpacing: '0.04em', marginTop: 3 }}>
              {invoice?.invoice_number || '—'}
            </div>
          </div>
        </div>
      </div>

      {/* who it is for, and the period the loads were driven in */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 30, padding: '20px 24px 0' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={smallHead}>bill to</div>
          <div style={{ fontSize: 14.5, fontWeight: 700, marginTop: 6 }}>{invoice?.customer_name || '—'}</div>
          {invoice?.customer_address ? (
            <div style={{ fontSize: 11.5, color: RR.muted, marginTop: 4, whiteSpace: 'pre-line', lineHeight: 1.5 }}>
              {invoice.customer_address}
            </div>
          ) : null}
          {invoice?.customer_email ? (
            <div style={{ fontSize: 11.5, color: RR.muted, marginTop: 4 }}>{invoice.customer_email}</div>
          ) : null}
        </div>
        <div style={{ width: 218, flexShrink: 0 }}>
          <TotalRow label="period" value={period} />
          <TotalRow label="issued" value={dateOf(invoice?.issued_on)} />
          <TotalRow label="due" value={dateOf(invoice?.due_on)} />
          <TotalRow label="their ref" value={invoice?.customer_ref || '—'} />
        </div>
      </div>

      {/* ── THE WORK, CUT INTO WEEKS ─────────────────────────────────────────
          Each week ends in its own subtotal, because that is how the money gets
          checked: a week at a time, against the diary, not a page at a time. */}
      <div style={{ padding: '18px 24px 0' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
          <colgroup>
            <col style={{ width: 74 }} />
            <col style={{ width: 66 }} />
            <col />
            <col style={{ width: 92 }} />
          </colgroup>
          <thead>
            <tr>
              {['date', 'job no.', 'the work', 'amount'].map((heading, i) => (
                <th
                  key={heading}
                  style={{
                    ...head,
                    textAlign: i === 3 ? 'right' : 'left',
                    padding: '0 8px 6px',
                    borderBottom: `2px solid ${ink}`,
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
                    <td style={{ ...cell, fontFamily: mono, whiteSpace: 'nowrap', fontSize: 11 }}>
                      {dateOf(job.date)}
                    </td>
                    <td style={{ ...cell, fontFamily: mono, fontSize: 11 }}>{job.job_no || ''}</td>
                    <td style={cell}>
                      {job.description || ''}
                      {job.goods ? (
                        <div style={{ fontSize: 9.5, color: RR.muted, marginTop: 2, lineHeight: 1.4 }}>{job.goods}</div>
                      ) : null}
                    </td>
                    <td style={{ ...cell, textAlign: 'right', fontFamily: mono, whiteSpace: 'nowrap' }}>
                      {money(lineAmount(job))}
                    </td>
                  </tr>
                ))}

                {blocks.length > 1 ? (
                  <tr>
                    <td colSpan={3} style={{ padding: '5px 8px', borderBottom: `1px solid ${ink}`, background: '#F2EEE4' }}>
                      <span style={{ ...smallHead, color: ink }}>week {block.label}</span>
                    </td>
                    <td
                      style={{
                        padding: '5px 8px',
                        textAlign: 'right',
                        fontFamily: mono,
                        fontSize: 11.5,
                        fontWeight: 700,
                        borderBottom: `1px solid ${ink}`,
                        background: '#F2EEE4',
                      }}
                    >
                      {money(block.total)}
                    </td>
                  </tr>
                ) : null}
              </React.Fragment>
            ))}

            {jobs.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ ...cell, color: RR.muted }}>
                  No jobs on this invoice yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '14px 24px 0' }}>
        <div style={{ width: 268 }}>
          {totals.rate > 0 ? (
            <>
              <TotalRow label="subtotal" value={money(totals.subtotal)} />
              <TotalRow label={`vat ${totals.rate}%`} value={money(totals.vat_amount)} />
            </>
          ) : null}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: RR.cab,
              padding: '10px 13px',
              marginTop: 6,
            }}
          >
            <span style={{ ...smallHead, color: RR.amber }}>total</span>
            <span style={{ fontFamily: mono, fontSize: 17, fontWeight: 800, color: RR.paper }}>
              {money(totals.total)}
            </span>
          </div>
        </div>
      </div>

      {invoice?.notes || invoice?.payment_details ? (
        <div style={{ display: 'flex', gap: 30, padding: '18px 24px 0' }}>
          {invoice?.notes ? (
            <div style={{ flex: 1 }}>
              <div style={smallHead}>notes</div>
              <div style={{ fontSize: 11.5, marginTop: 5, whiteSpace: 'pre-line', lineHeight: 1.55 }}>{invoice.notes}</div>
            </div>
          ) : null}
          {invoice?.payment_details ? (
            <div style={{ flex: 1 }}>
              <div style={smallHead}>how to pay</div>
              <div style={{ fontSize: 11.5, marginTop: 5, whiteSpace: 'pre-line', lineHeight: 1.55 }}>
                {invoice.payment_details}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      {invoice?.reprice_note ? (
        <div
          style={{
            margin: '18px 24px 0',
            borderLeft: `3px solid ${RR.amber}`,
            paddingLeft: 11,
            fontSize: 10.5,
            lineHeight: 1.55,
            color: RR.muted,
          }}
        >
          {invoice.reprice_note}
        </div>
      ) : null}

      <div
        style={{
          marginTop: 22,
          borderTop: `1px solid ${RR.hair}`,
          padding: '10px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span style={{ ...smallHead, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true">
            <rect width="12" height="12" fill={RR.saltire} />
            <path d="M0 0 L12 12 M12 0 L0 12" stroke="#ffffff" strokeWidth="2.6" />
          </svg>
          scotland
        </span>
        <span style={smallHead}>roadrunner · haulage invoicing</span>
      </div>
    </div>
  );
});

export default InvoiceSheet;