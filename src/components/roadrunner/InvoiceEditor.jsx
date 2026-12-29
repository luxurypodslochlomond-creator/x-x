import React, { useState } from 'react';
import JobRows from './JobRows';
import InvoiceDocuments from './InvoiceDocuments';
import ReadThePaper from './invoice/ReadThePaper';
import TicketGaps from './invoice/TicketGaps';
import InvoiceJobLinks from '@/components/roadrunner/invoice/InvoiceJobLinks';
import PaymentPack from '@/components/roadrunner/papers/PaymentPack';
import AskTheBook from './AskTheBook';
import RememberedCustomers from './invoice/RememberedCustomers';
import { addPapers } from './papers';
import { field, label as labelStyle } from './roadrunnerUi';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { totalsOf, money } from './invoiceTotals';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

function Field({ name, value, onChange, type = 'text', placeholder, rows, wide, gap }) {
  const { t } = useRoadrunnerLanguage();
  const shared = { ...field, gridColumn: wide ? '1 / -1' : undefined };
  return (
    <label style={{ display: 'block' }}>
      <span style={{ ...labelStyle, display: 'block', marginBottom: 6 }}>{t(name)}</span>
      {rows ? (
        <textarea
          data-gap={gap}
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder ? t(placeholder) : undefined}
          rows={rows}
          style={{ ...shared, resize: 'vertical' }}
        />
      ) : (
        <input
          data-gap={gap}
          type={type}
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder ? t(placeholder) : undefined}
          style={shared}
        />
      )}
    </label>
  );
}

// ── THE ORDER A MAN ACTUALLY WORKS IN ─────────────────────────────────────────
// The editor used to open with eight boxes: invoice number, their ref, issued, due,
// customer, their email, VAT, status, then the address — and the two doors a driver
// actually uses at a gate, photograph it and office file, were below all of it. On a phone
// that is a screen of questions before the one thing he came to do.
//
// So the sheet now reads in the order the job happens: the paper goes in first (it is in his
// hand, and the reading of it fills in the rest), then the work, then who it is for, then
// how to pay. Nothing has been removed and nothing new is asked for — it is the same sheet,
// put down in the order a haulier does it.
export default function InvoiceEditor({ draft, onChange, narrow, onNewTicket }) {
  const { t } = useRoadrunnerLanguage();
  const set = (patch) => onChange({ ...draft, ...patch });
  const totals = totalsOf(draft);
  // What the reading hands to the clerk. It is held here because the papers and the clerk
  // are two rooms, and the finding has to be able to walk from one to the other.
  const [asked, setAsked] = useState(null);

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      {/* ── THE PAPER DOES THE TYPING ──
          A new ticket opened with eight empty boxes, and the book could already read a paper —
          but only after a ticket existed and only if you then asked for it in words. Brian,
          29 December: "why not you just take photo and make sure no fields missed". So the
          photo comes first now, it fills what it can, and the list of what is still blank sits
          directly underneath it. Nothing is filled until he presses, and nothing is overwritten
          that he typed himself. */}
      <ReadThePaper
        draft={draft}
        onChange={onChange}
        onPapers={(documents) => set({ documents })}
        narrow={narrow}
      />
      <TicketGaps draft={draft} />
      <InvoiceJobLinks invoice={draft} onChange={onChange} />

      {/* The paper first: shoot the POD at the gate, or take the file the office sent. */}
      <div data-gap="documents">
      <InvoiceDocuments
        documents={draft.documents || []}
        jobs={draft.jobs || []}
        invoice={draft}
        onChange={(documents) => set({ documents })}
        onTakenOff={(paper) => set({ papers_taken_off: [...(draft.papers_taken_off || []), paper] })}
        onNotes={(notes) => set({ notes })}
        onSort={(text) => setAsked({ text, at: Date.now() })}
      />
      </div>
      <PaymentPack invoice={draft} onChange={(payment_pack) => set({ payment_pack })} />

      {/* The clerk, right under the papers it reads — and only once there is a paper to read.
          It proposes what the ticket should say instead, prints every line as it stands beside
          the line as it would read, and moves nothing until he presses. */}
      {(draft.documents || []).length ? <AskTheBook draft={draft} onChange={onChange} opening={asked} onNewTicket={onNewTicket} /> : null}

      {/* Then the work the paper proves. */}
      <div data-gap="jobs" style={{ borderTop: `1px solid ${RR.steel}`, paddingTop: 16 }}>
        <JobRows
          jobs={draft.jobs || []}
          onChange={(jobs) => set({ jobs })}
          narrow={narrow}
          onKeepSheet={(doc) => set({ documents: addPapers(draft.documents, [doc]).documents })}
        />
      </div>

      {/* Then the ticket itself. */}
      <div style={{ display: 'grid', gap: 16, borderTop: `1px solid ${RR.steel}`, paddingTop: 16 }}>
        {/* The names already on the book, before the box that asks for one. Tapping fills
            the blank lines only — the same rule the paper reader keeps. */}
        <RememberedCustomers draft={draft} onChange={onChange} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
          <Field name="invoice number" value={draft.invoice_number} onChange={(v) => set({ invoice_number: v })} />
          <Field name="their ref" value={draft.customer_ref} onChange={(v) => set({ customer_ref: v })} placeholder="PO or job no." />
          <Field name="issued" type="date" gap="issued_on" value={draft.issued_on} onChange={(v) => set({ issued_on: v })} />
          <Field name="due" type="date" gap="due_on" value={draft.due_on} onChange={(v) => set({ due_on: v })} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
          <Field name="customer" gap="customer_name" value={draft.customer_name} onChange={(v) => set({ customer_name: v })} placeholder="who owes it" />
          <Field name="their email" type="email" value={draft.customer_email} onChange={(v) => set({ customer_email: v })} />
          <Field name="vat %" value={draft.vat_rate} onChange={(v) => set({ vat_rate: v })} placeholder="20" />
          <label style={{ display: 'block' }}>
            <span style={{ ...labelStyle, display: 'block', marginBottom: 6 }}>{t('status')}</span>
            <select value={draft.status || 'draft'} onChange={(e) => set({ status: e.target.value })} style={field}>
              <option value="draft">{t('Draft')}</option>
              <option value="sent">{t('Sent')}</option>
              <option value="paid">{t('Paid')}</option>
            </select>
          </label>
        </div>

        <Field
          name="billing address"
          value={draft.customer_address}
          onChange={(v) => set({ customer_address: v })}
          rows={3}
          wide
          placeholder={'Unit 4, Industrial Estate\nAberdeen AB12 3CD'}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
        <Field name="notes" value={draft.notes} onChange={(v) => set({ notes: v })} rows={3} />
        <Field name="how to pay" gap="payment_details" value={draft.payment_details} onChange={(v) => set({ payment_details: v })} rows={3} placeholder={'Account 12345678\nSort 00-00-00'} />
      </div>

      {/* The money lands at the foot of the sheet, where a man reads it last — it used to sit
          halfway down, with two more boxes underneath it. */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: narrow ? 12 : 22, fontFamily: 'ui-monospace, monospace', fontSize: 13, borderTop: `1px solid ${RR.steel}`, paddingTop: 14 }}>
        <span style={{ color: RR.dim }}>{t('subtotal')} {money(totals.subtotal)}</span>
        <span style={{ color: RR.dim }}>{t('vat')} {money(totals.vat_amount)}</span>
        <span style={{ color: RR.amber, fontWeight: 800 }}>{t('total')} {money(totals.total)}</span>
      </div>

      <Field
        name="repriced — say it on the invoice"
        value={draft.reprice_note}
        onChange={(v) => set({ reprice_note: v })}
        rows={2}
        wide
        placeholder="Repriced on 14 Dec: Aberdeen run was quoted at £280, charged at £320 after the second collection."
      />
    </div>
  );
}