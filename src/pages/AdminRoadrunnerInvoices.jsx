import React, { useEffect, useRef, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Trash2 } from 'lucide-react';
import RoadrunnerHeader from '@/components/roadrunner/RoadrunnerHeader';
import BookSummary from '@/components/roadrunner/BookSummary';
import InvoicePreview from '@/components/roadrunner/InvoicePreview';
import InvoiceEditor from '@/components/roadrunner/InvoiceEditor';
import downloadInvoicePdf from '@/components/roadrunner/downloadInvoicePdf';
import useNarrow from '@/components/roadrunner/useNarrow';
import { money, totalsOf } from '@/components/roadrunner/invoiceTotals';
import { dateOf } from '@/components/roadrunner/InvoiceSheet';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { btnQuiet, panel, mono, label } from '@/components/roadrunner/roadrunnerUi';

const statusTone = { draft: '#8B8578', sent: '#3D7BC4', paid: '#2E8B57' };

export default function AdminRoadrunnerInvoices() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [confirming, setConfirming] = useState(null);
  const sheetRef = useRef(null);
  const narrow = useNarrow(760);

  const load = async () => {
    const page = await base44.entities.RoadrunnerInvoice.list({ sort: '-created_date', limit: 100 });
    setInvoices(Array.isArray(page) ? page : page.items || []);
  };

  useEffect(() => {
    load().finally(() => setLoading(false));
  }, []);

  const nextNumber = () => {
    const year = new Date().getFullYear();
    const nums = invoices
      .map((inv) => Number(String(inv.invoice_number || '').split('-').pop()))
      .filter((n) => !Number.isNaN(n));
    const next = (nums.length ? Math.max(...nums) : 0) + 1;
    return `RR-${year}-${String(next).padStart(4, '0')}`;
  };

  const startNew = () => {
    setNotice('');
    setConfirming(null);
    setDraft({
      invoice_number: nextNumber(),
      customer_name: '',
      customer_email: '',
      customer_address: '',
      customer_ref: '',
      issued_on: new Date().toISOString().slice(0, 10),
      due_on: '',
      jobs: [],
      vat_rate: 20,
      status: 'draft',
      notes: '',
      payment_details: '',
      reprice_note: '',
    });
  };

  const open = (invoice) => {
    setNotice('');
    setConfirming(null);
    setDraft(invoice);
  };

  // Saving used to close the invoice, so the next thing a haulier wanted — the PDF —
  // meant finding it again in the book. It stays open now, and says that it is saved.
  const save = async () => {
    if (!String(draft.customer_name || '').trim()) {
      setNotice('Who owes it? Put the customer name in before saving.');
      return;
    }
    if (!(draft.jobs || []).length) {
      setNotice('Add at least one job — the money is only ever the sum of the jobs.');
      return;
    }

    setNotice('');
    setSaving(true);
    try {
      const totals = totalsOf(draft);
      const payload = { ...draft, subtotal: totals.subtotal, vat_amount: totals.vat_amount, total: totals.total };
      const record = draft.id
        ? await base44.entities.RoadrunnerInvoice.update(draft.id, payload)
        : await base44.entities.RoadrunnerInvoice.create(payload);
      setDraft({ ...payload, ...record });
      await load();
      setNotice('Saved to the book. Download the PDF, or send it on.');
    } finally {
      setSaving(false);
    }
  };

  const download = async () => {
    setBusy(true);
    try {
      await downloadInvoicePdf(sheetRef.current, `${draft.invoice_number || 'roadrunner-invoice'}.pdf`);
    } finally {
      setBusy(false);
    }
  };

  const remove = async (invoice) => {
    await base44.entities.RoadrunnerInvoice.delete(invoice.id);
    setConfirming(null);
    if (draft?.id === invoice.id) setDraft(null);
    await load();
  };

  return (
    <div style={{ background: RR.cab, minHeight: '100vh', padding: narrow ? '18px 13px 70px' : '26px 18px 70px', color: RR.bone }}>
      <div style={{ maxWidth: 1160, margin: '0 auto' }}>
        <RoadrunnerHeader
          narrow={narrow}
          editing={Boolean(draft)}
          busy={busy}
          saving={saving}
          onNew={startNew}
          onBack={() => setDraft(null)}
          onDownload={download}
          onSave={save}
        />

        {notice ? (
          <div style={{ borderLeft: `3px solid ${RR.amber}`, paddingLeft: 11, fontSize: 13, lineHeight: 1.5, marginBottom: 18, color: 'rgba(245,242,234,0.8)' }}>
            {notice}
          </div>
        ) : null}

        {draft ? (
          <div style={{ display: 'grid', gap: 22, gridTemplateColumns: narrow ? 'minmax(0, 1fr)' : 'repeat(auto-fit, minmax(430px, 1fr))', alignItems: 'start' }}>
            <div style={{ ...panel, padding: narrow ? 13 : 20 }}>
              <InvoiceEditor draft={draft} onChange={setDraft} narrow={narrow} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ ...label, marginBottom: 10 }}>what they receive</div>
              <InvoicePreview sheetRef={sheetRef} invoice={draft} />
            </div>
          </div>
        ) : loading ? (
          <div style={{ ...label, padding: '40px 0' }}>loading the book…</div>
        ) : invoices.length === 0 ? (
          <div style={{ ...panel, padding: 30, textAlign: 'center' }}>
            <div style={{ fontSize: 15, marginBottom: 6 }}>No invoices yet.</div>
            <div style={{ fontSize: 13, color: 'rgba(245,242,234,0.5)' }}>
              Add the jobs, price them, download the PDF, send it.
            </div>
          </div>
        ) : (
          <>
            <BookSummary invoices={invoices} narrow={narrow} />
            <div style={{ display: 'grid', gap: 10 }}>
              {invoices.map((invoice) => (
                <div
                  key={invoice.id}
                  style={{ ...panel, padding: narrow ? 13 : '14px 18px', display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'space-between' }}
                >
                  <div style={{ flex: '1 1 200px', minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                      <span style={{ fontFamily: mono, fontWeight: 800, fontSize: 13, color: RR.amber }}>
                        {invoice.invoice_number}
                      </span>
                      <span
                        style={{
                          fontFamily: mono,
                          fontSize: 9,
                          letterSpacing: '0.16em',
                          textTransform: 'uppercase',
                          color: '#0B0C0E',
                          background: statusTone[invoice.status] || statusTone.draft,
                          borderRadius: 3,
                          padding: '2px 7px',
                        }}
                      >
                        {invoice.status || 'draft'}
                      </span>
                    </div>
                    <div style={{ fontSize: 14, marginTop: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {invoice.customer_name || 'No customer yet'}
                    </div>
                    <div style={{ fontSize: 11, color: 'rgba(245,242,234,0.45)', marginTop: 3, fontFamily: mono }}>
                      {(invoice.jobs || []).length} job{(invoice.jobs || []).length === 1 ? '' : 's'} · issued {dateOf(invoice.issued_on)}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginLeft: 'auto' }}>
                    <span style={{ fontFamily: mono, fontSize: 16, fontWeight: 800 }}>{money(invoice.total)}</span>
                    {confirming === invoice.id ? (
                      <>
                        <button onClick={() => remove(invoice)} style={{ ...btnQuiet, padding: '7px 13px', borderColor: 'rgba(226,96,42,0.6)', color: '#E2602A' }}>
                          Delete
                        </button>
                        <button onClick={() => setConfirming(null)} style={{ ...btnQuiet, padding: '7px 13px' }}>
                          Keep
                        </button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => open(invoice)} style={{ ...btnQuiet, padding: '7px 13px' }}>
                          Edit
                        </button>
                        <button
                          onClick={() => setConfirming(invoice.id)}
                          title="Delete"
                          style={{ background: 'transparent', border: 'none', color: 'rgba(245,242,234,0.35)', cursor: 'pointer', padding: 4, lineHeight: 0 }}
                        >
                          <Trash2 size={15} />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}