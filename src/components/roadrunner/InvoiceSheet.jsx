import React, { forwardRef } from 'react';
import { RR } from './roadrunnerBrand';
import { mono } from './roadrunnerUi';
import { money, lineAmount, totalsOf } from './invoiceTotals';
import RoadrunnerMark from './RoadrunnerMark';

const paperLabel = {
  fontFamily: mono,
  fontSize: 9,
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  color: RR.muted,
};

const cell = {
  padding: '9px 10px',
  borderBottom: `1px solid ${RR.hair}`,
  fontSize: 12,
  color: RR.ink,
  verticalAlign: 'top',
};

const numCell = { ...cell, textAlign: 'right', fontFamily: mono, whiteSpace: 'nowrap' };

export const dateOf = (value) => {
  const parts = String(value || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!parts) return value ? String(value) : '—';
  const d = new Date(Number(parts[1]), Number(parts[2]) - 1, Number(parts[3]));
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
};

function TotalRow({ label, value, strong }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', borderBottom: `1px solid ${RR.hair}` }}>
      <span style={paperLabel}>{label}</span>
      <span style={{ fontFamily: mono, fontSize: strong ? 13 : 12, fontWeight: strong ? 700 : 400 }}>{value}</span>
    </div>
  );
}

const InvoiceSheet = forwardRef(function InvoiceSheet({ invoice }, ref) {
  const jobs = invoice?.jobs || [];
  const totals = totalsOf(invoice);

  return (
    <div
      ref={ref}
      style={{
        width: 780,
        background: RR.paper,
        color: RR.ink,
        fontFamily: 'Helvetica, Arial, sans-serif',
        border: `1px solid ${RR.hair}`,
        boxSizing: 'border-box',
      }}
    >
      {/* the cab: dark, with the marker lights lit across the top */}
      <div style={{ background: RR.cab, padding: '16px 26px 16px' }}>
        <div style={{ display: 'flex', gap: 7, marginBottom: 16 }}>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <span
              key={i}
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: i % 3 === 0 ? RR.amber : RR.amberDim,
              }}
            />
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <RoadrunnerMark tone="light" size={21} />
            <div style={{ ...paperLabel, color: RR.amberDim, marginTop: 9, letterSpacing: '0.24em' }}>
              haulage · scotland
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ ...paperLabel, color: RR.amber }}>invoice</div>
            <div style={{ fontFamily: mono, fontSize: 19, fontWeight: 800, color: RR.paper, letterSpacing: '0.05em', marginTop: 4 }}>
              {invoice?.invoice_number || '—'}
            </div>
          </div>
        </div>
      </div>

      {/* who it is for, and when it is due */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 32, padding: '22px 26px 0' }}>
        <div style={{ flex: 1 }}>
          <div style={paperLabel}>bill to</div>
          <div style={{ fontSize: 15, fontWeight: 700, marginTop: 7 }}>{invoice?.customer_name || '—'}</div>
          {invoice?.customer_address ? (
            <div style={{ fontSize: 12, color: RR.muted, marginTop: 5, whiteSpace: 'pre-line', lineHeight: 1.5 }}>
              {invoice.customer_address}
            </div>
          ) : null}
          {invoice?.customer_email ? (
            <div style={{ fontSize: 12, color: RR.muted, marginTop: 5 }}>{invoice.customer_email}</div>
          ) : null}
        </div>
        <div style={{ width: 230 }}>
          <TotalRow label="issued" value={dateOf(invoice?.issued_on)} />
          <TotalRow label="due" value={dateOf(invoice?.due_on)} />
          <TotalRow label="their ref" value={invoice?.customer_ref || '—'} />
        </div>
      </div>

      {/* the jobs come first, and the money is only their sum */}
      <div style={{ padding: '20px 26px 0' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              {['date', 'job', 'qty', 'unit', 'rate', 'amount'].map((heading, i) => (
                <th
                  key={heading}
                  style={{
                    ...paperLabel,
                    textAlign: i >= 2 ? 'right' : 'left',
                    padding: '0 10px 8px',
                    borderBottom: `2px solid ${RR.cab}`,
                  }}
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {jobs.map((job, i) => (
              <tr key={i}>
                <td style={{ ...cell, fontFamily: mono, whiteSpace: 'nowrap' }}>{dateOf(job.date)}</td>
                <td style={cell}>
                  {job.description || ''}
                  {job.goods ? (
                    <div style={{ fontSize: 10, color: RR.muted, marginTop: 3, lineHeight: 1.4 }}>{job.goods}</div>
                  ) : null}
                </td>
                <td style={numCell}>{job.quantity ?? ''}</td>
                <td style={{ ...cell, color: RR.muted }}>{job.unit || ''}</td>
                <td style={numCell}>{job.unit_price != null ? money(job.unit_price) : ''}</td>
                <td style={{ ...numCell, fontWeight: 700 }}>{money(lineAmount(job))}</td>
              </tr>
            ))}
            {jobs.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ ...cell, color: RR.muted }}>
                  No jobs on this invoice yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '16px 26px 0' }}>
        <div style={{ width: 280 }}>
          <TotalRow label="subtotal" value={money(totals.subtotal)} />
          <TotalRow label={`vat ${totals.rate}%`} value={money(totals.vat_amount)} />
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: RR.cab,
              padding: '11px 14px',
              marginTop: 7,
            }}
          >
            <span style={{ ...paperLabel, color: RR.amber }}>total</span>
            <span style={{ fontFamily: mono, fontSize: 18, fontWeight: 800, color: RR.paper }}>
              {money(totals.total)}
            </span>
          </div>
        </div>
      </div>

      {invoice?.notes || invoice?.payment_details ? (
        <div style={{ display: 'flex', gap: 32, padding: '20px 26px 0' }}>
          {invoice?.notes ? (
            <div style={{ flex: 1 }}>
              <div style={paperLabel}>notes</div>
              <div style={{ fontSize: 12, marginTop: 6, whiteSpace: 'pre-line', lineHeight: 1.55 }}>{invoice.notes}</div>
            </div>
          ) : null}
          {invoice?.payment_details ? (
            <div style={{ flex: 1 }}>
              <div style={paperLabel}>how to pay</div>
              <div style={{ fontSize: 12, marginTop: 6, whiteSpace: 'pre-line', lineHeight: 1.55 }}>
                {invoice.payment_details}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      {invoice?.reprice_note ? (
        <div
          style={{
            margin: '20px 26px 0',
            borderLeft: `3px solid ${RR.amber}`,
            paddingLeft: 12,
            fontSize: 11,
            lineHeight: 1.55,
            color: RR.muted,
          }}
        >
          {invoice.reprice_note}
        </div>
      ) : null}

      <div
        style={{
          marginTop: 24,
          borderTop: `1px solid ${RR.hair}`,
          padding: '11px 26px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span style={{ ...paperLabel, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true">
            <rect width="12" height="12" fill={RR.saltire} />
            <path d="M0 0 L12 12 M12 0 L0 12" stroke="#ffffff" strokeWidth="2.6" />
          </svg>
          scotland
        </span>
        <span style={paperLabel}>roadrunner · haulage invoicing</span>
      </div>
    </div>
  );
});

export default InvoiceSheet;