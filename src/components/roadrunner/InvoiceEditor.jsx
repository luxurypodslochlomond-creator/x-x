import React from 'react';
import JobRows from './JobRows';
import InvoiceDocuments from './InvoiceDocuments';
import AskTheBook from './AskTheBook';
import { addPapers } from './papers';
import { field, label as labelStyle } from './roadrunnerUi';
import { RR } from './roadrunnerBrand';
import { totalsOf, money } from './invoiceTotals';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

function Field({ name, value, onChange, type = 'text', placeholder, rows, wide }) {
  const { t } = useRoadrunnerLanguage();
  const shared = { ...field, gridColumn: wide ? '1 / -1' : undefined };
  return (
    <label style={{ display: 'block' }}>
      <span style={{ ...labelStyle, display: 'block', marginBottom: 6 }}>{t(name)}</span>
      {rows ? (
        <textarea
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder ? t(placeholder) : undefined}
          rows={rows}
          style={{ ...shared, resize: 'vertical' }}
        />
      ) : (
        <input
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

export default function InvoiceEditor({ draft, onChange, narrow }) {
  const { t } = useRoadrunnerLanguage();
  const set = (patch) => onChange({ ...draft, ...patch });
  const totals = totalsOf(draft);

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
        <Field name="invoice number" value={draft.invoice_number} onChange={(v) => set({ invoice_number: v })} />
        <Field name="their ref" value={draft.customer_ref} onChange={(v) => set({ customer_ref: v })} placeholder="PO or job no." />
        <Field name="issued" type="date" value={draft.issued_on} onChange={(v) => set({ issued_on: v })} />
        <Field name="due" type="date" value={draft.due_on} onChange={(v) => set({ due_on: v })} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
        <Field name="customer" value={draft.customer_name} onChange={(v) => set({ customer_name: v })} placeholder="who owes it" />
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

      {/* The door where he says what he wants in his own words. It proposes; it never
          changes anything on its own — the press is his. */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 16 }}>
        <AskTheBook draft={draft} onChange={onChange} />
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 16 }}>
        <JobRows
          jobs={draft.jobs || []}
          onChange={(jobs) => set({ jobs })}
          narrow={narrow}
          onKeepSheet={(doc) => set({ documents: addPapers(draft.documents, [doc]).documents })}
        />
      </div>

      <InvoiceDocuments
        documents={draft.documents || []}
        jobs={draft.jobs || []}
        invoice={draft}
        onChange={(documents) => set({ documents })}
        onNotes={(notes) => set({ notes })}
      />

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: narrow ? 12 : 22, fontFamily: 'ui-monospace, monospace', fontSize: 13 }}>
        <span style={{ color: RR.dim }}>{t('subtotal')} {money(totals.subtotal)}</span>
        <span style={{ color: RR.dim }}>{t('vat')} {money(totals.vat_amount)}</span>
        <span style={{ color: RR.amber, fontWeight: 800 }}>{t('total')} {money(totals.total)}</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
        <Field name="notes" value={draft.notes} onChange={(v) => set({ notes: v })} rows={3} />
        <Field name="how to pay" value={draft.payment_details} onChange={(v) => set({ payment_details: v })} rows={3} placeholder={'Account 12345678\nSort 00-00-00'} />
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