import React from 'react';
import { dateOf } from './InvoiceSheet';

// ── THE SHEET THAT COMES OUT OF THE PILE ──────────────────────────────────────
// Four photographs of four bits of paper is not a document. This is: what each one is,
// what it says, and what the set as a whole does and does not settle — printed white on
// paper, because the person who needs it is an office, a customer or an insurer, and none
// of them want a screenshot of a phone.
const ink = '#1a1612';
const faint = '#6b6258';
const rule = '#d8d2c4';
const mono = 'ui-monospace, SFMono-Regular, Menlo, monospace';

export default function PapersReadSheet({ invoice, documents, reading, sheetRef }) {
  const today = new Date().toISOString().slice(0, 10);

  return (
    <div
      ref={sheetRef}
      style={{ width: 820, background: '#ffffff', color: ink, padding: '44px 48px 40px', boxSizing: 'border-box' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 24, borderBottom: `2px solid ${ink}`, paddingBottom: 12 }}>
        <div>
          <div style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.3em', textTransform: 'uppercase', color: faint }}>
            roadrunner · the book
          </div>
          <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em', marginTop: 5 }}>What the papers say</div>
        </div>
        <div style={{ textAlign: 'right', fontFamily: mono, fontSize: 10, lineHeight: 1.7, color: faint }}>
          <div>{dateOf(today)}</div>
          {invoice?.invoice_number ? <div>{invoice.invoice_number}</div> : null}
          {invoice?.customer_name ? <div>{invoice.customer_name}</div> : null}
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        <div style={{ fontFamily: mono, fontSize: 8.5, letterSpacing: '0.16em', textTransform: 'uppercase', color: faint, marginBottom: 6 }}>
          papers read — {(documents || []).length}
        </div>
        {(documents || []).map((doc, index) => (
          <div key={doc.file_uri || doc.name} style={{ display: 'flex', gap: 10, fontFamily: mono, fontSize: 10, color: ink, padding: '3px 0', borderBottom: `1px solid ${rule}` }}>
            <span style={{ color: faint, width: 18 }}>{index + 1}</span>
            <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{doc.name}</span>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 22, fontSize: 13, lineHeight: 1.65, whiteSpace: 'pre-wrap' }}>{reading}</div>

      <div style={{ marginTop: 26, borderTop: `1px solid ${rule}`, paddingTop: 10, fontSize: 10.5, lineHeight: 1.6, color: faint }}>
        Every figure above is quoted from a paper on this ticket and not worked out here. Where a paper did not carry something, this sheet says so rather than filling the gap. The papers themselves are kept with the ticket, in private storage.
      </div>
    </div>
  );
}