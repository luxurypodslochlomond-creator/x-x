import React from 'react';
import { money, totalsOf } from './invoiceTotals';
import { dateOf } from './InvoiceSheet';

// ── THE SHEET THAT SETTLES AN ARGUMENT ────────────────────────────────────────
// This is the paper a customer's accounts department can work from without ringing
// anybody: every ticket, the day it went out, the day it was due, what it came to and
// whether it has been paid. Then the four figures that actually matter — invoiced, paid,
// still owed, and late.
//
// It is printed white on paper because it is a document, not a screen. Same reason the
// invoice is: this is the sheet that gets forwarded to somebody who was not there.
const ink = '#1a1612';
const faint = '#6b6258';
const rule = '#d8d2c4';
const signal = '#b3261e';

const stateOf = (invoice, today) => {
  if (invoice.status === 'paid') return { word: 'paid', tone: '#2f6b46' };
  const due = String(invoice.due_on || '').slice(0, 10);
  if (due && due < today) return { word: 'late', tone: signal };
  return { word: 'out', tone: faint };
};

const cell = {
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  fontSize: 11,
  letterSpacing: '0.02em',
  color: ink,
  padding: '7px 0',
  verticalAlign: 'top',
};

const head = {
  ...cell,
  fontSize: 8.5,
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  color: faint,
  paddingBottom: 6,
  borderBottom: `1px solid ${ink}`,
};

const figure = (label, value, tone) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 18, padding: '5px 0', borderBottom: `1px solid ${rule}` }}>
    <span style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: faint }}>{label}</span>
    <span style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 13, fontWeight: 800, color: tone || ink }}>{value}</span>
  </div>
);

export default function StatementSheet({ customer, sheetRef }) {
  if (!customer) return null;
  const today = new Date().toISOString().slice(0, 10);
  const first = customer.invoices[0];
  const last = customer.invoices[customer.invoices.length - 1];

  return (
    <div
      ref={sheetRef}
      style={{ width: 820, background: '#ffffff', color: ink, padding: '44px 48px 40px', boxSizing: 'border-box' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 24, borderBottom: `2px solid ${ink}`, paddingBottom: 12 }}>
        <div>
          <div style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 9, letterSpacing: '0.3em', textTransform: 'uppercase', color: faint }}>
            roadrunner · the book
          </div>
          <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em', marginTop: 5 }}>Statement of account</div>
        </div>
        <div style={{ textAlign: 'right', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 10, lineHeight: 1.7, color: faint }}>
          <div>printed {dateOf(today)}</div>
          {first ? <div>from {dateOf(first.issued_on)}</div> : null}
          {last ? <div>to {dateOf(last.issued_on)}</div> : null}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 30, marginTop: 18 }}>
        <div style={{ maxWidth: 380 }}>
          <div style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 8.5, letterSpacing: '0.16em', textTransform: 'uppercase', color: faint }}>owed by</div>
          <div style={{ fontSize: 17, fontWeight: 800, marginTop: 5 }}>{customer.name}</div>
          {customer.latest?.customer_address ? (
            <div style={{ fontSize: 12, lineHeight: 1.55, color: faint, marginTop: 5, whiteSpace: 'pre-line' }}>{customer.latest.customer_address}</div>
          ) : null}
          {customer.latest?.customer_ref ? (
            <div style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 10, color: faint, marginTop: 6 }}>their ref {customer.latest.customer_ref}</div>
          ) : null}
        </div>
        <div style={{ width: 260 }}>
          {figure('invoiced', money(customer.invoiced))}
          {figure('paid', money(customer.paid), '#2f6b46')}
          {figure('still owed', money(customer.outstanding))}
          {figure('of that, late', money(customer.overdue), customer.overdue > 0 ? signal : ink)}
        </div>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 26 }}>
        <thead>
          <tr>
            <th style={{ ...head, textAlign: 'left', width: 120 }}>ticket</th>
            <th style={{ ...head, textAlign: 'left', width: 100 }}>issued</th>
            <th style={{ ...head, textAlign: 'left', width: 100 }}>due</th>
            <th style={{ ...head, textAlign: 'left' }}>work</th>
            <th style={{ ...head, textAlign: 'right', width: 100 }}>total</th>
            <th style={{ ...head, textAlign: 'right', width: 60 }}>state</th>
          </tr>
        </thead>
        <tbody>
          {customer.invoices.map((invoice) => {
            const state = stateOf(invoice, today);
            const jobs = invoice.jobs || [];
            return (
              <tr key={invoice.id}>
                <td style={{ ...cell, borderBottom: `1px solid ${rule}`, fontWeight: 700 }}>{invoice.invoice_number}</td>
                <td style={{ ...cell, borderBottom: `1px solid ${rule}` }}>{dateOf(invoice.issued_on)}</td>
                <td style={{ ...cell, borderBottom: `1px solid ${rule}` }}>{invoice.due_on ? dateOf(invoice.due_on) : '—'}</td>
                <td style={{ ...cell, borderBottom: `1px solid ${rule}`, color: faint }}>
                  {jobs.length === 1
                    ? (jobs[0].description || jobs[0].goods || '1 job')
                    : `${jobs.length} jobs${jobs[0]?.description ? ` · ${jobs[0].description}` : ''}`}
                </td>
                <td style={{ ...cell, borderBottom: `1px solid ${rule}`, textAlign: 'right', fontWeight: 700 }}>{money(totalsOf(invoice).total)}</td>
                <td style={{ ...cell, borderBottom: `1px solid ${rule}`, textAlign: 'right', color: state.tone, textTransform: 'uppercase', fontSize: 9, letterSpacing: '0.12em' }}>{state.word}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 30, marginTop: 26, borderTop: `2px solid ${ink}`, paddingTop: 12 }}>
        <div style={{ maxWidth: 400, fontSize: 11.5, lineHeight: 1.6, color: faint }}>
          {customer.latest?.payment_details ? (
            <>
              <div style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 8.5, letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: 4 }}>how to pay</div>
              <div style={{ whiteSpace: 'pre-line', color: ink }}>{customer.latest.payment_details}</div>
            </>
          ) : null}
          <div style={{ marginTop: 10 }}>
            Every ticket above is on the book with its papers — the signed POD, the CMR, the weighbridge ticket — and every version it has been through, kept exactly as it stood.
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 8.5, letterSpacing: '0.16em', textTransform: 'uppercase', color: faint }}>total owed</div>
          <div style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 30, fontWeight: 800, letterSpacing: '-0.03em', marginTop: 3 }}>{money(customer.outstanding)}</div>
        </div>
      </div>
    </div>
  );
}