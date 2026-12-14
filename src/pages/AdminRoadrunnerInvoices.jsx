import React, { useEffect, useRef, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Download, Save, ArrowLeft, Trash2 } from 'lucide-react';
import RoadrunnerBadge from '@/components/roadrunner/RoadrunnerBadge';
import useTruckHorn from '@/hooks/useTruckHorn';
import InvoiceSheet, { dateOf } from '@/components/roadrunner/InvoiceSheet';
import InvoiceEditor from '@/components/roadrunner/InvoiceEditor';
import downloadInvoicePdf from '@/components/roadrunner/downloadInvoicePdf';
import { money, totalsOf } from '@/components/roadrunner/invoiceTotals';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { btnAmber, btnQuiet, panel, mono, label } from '@/components/roadrunner/roadrunnerUi';

const statusTone = { draft: '#8B8578', sent: '#3D7BC4', paid: '#2E8B57' };

// Chrome, the way a badge reads on a grille: light at the top, dark in the middle,
// light again at the bottom, so the wordmark looks pressed out of metal.
const chromeWord = {
  fontFamily: mono,
  fontWeight: 800,
  letterSpacing: '0.14em',
  lineHeight: 1,
  background: 'linear-gradient(180deg,#FFFFFF 0%,#C9CED3 40%,#767C82 56%,#E8EBEE 100%)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
};

const markerLights = (count) =>
  Array.from({ length: count }, (_, i) => i);

export default function AdminRoadrunnerInvoices() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);
  const [busy, setBusy] = useState(false);
  const sheetRef = useRef(null);
  const honk = useTruckHorn();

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

  const newDraft = () => ({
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

  const save = async () => {
    setSaving(true);
    try {
      const totals = totalsOf(draft);
      const payload = { ...draft, subtotal: totals.subtotal, vat_amount: totals.vat_amount, total: totals.total };
      if (draft.id) await base44.entities.RoadrunnerInvoice.update(draft.id, payload);
      else await base44.entities.RoadrunnerInvoice.create(payload);
      await load();
      setDraft(null);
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
    if (!window.confirm(`Delete invoice ${invoice.invoice_number}?`)) return;
    await base44.entities.RoadrunnerInvoice.delete(invoice.id);
    await load();
  };

  return (
    <div style={{ background: RR.cab, minHeight: '100vh', padding: '26px 18px 70px', color: RR.bone }}>
      <div style={{ maxWidth: 1160, margin: '0 auto' }}>
        {/* the roof lights, running across the top of the cab */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20, alignItems: 'center' }}>
          {markerLights(11).map((i) => (
            <span
              key={i}
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: RR.amber,
                opacity: i % 3 === 0 ? 1 : 0.26,
                boxShadow: i % 3 === 0 ? '0 0 9px rgba(255,176,32,0.95)' : 'none',
              }}
            />
          ))}
          <span style={{ ...label, marginLeft: 8, letterSpacing: '0.26em' }}>the book</span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, alignItems: 'center', justifyContent: 'space-between', marginBottom: 26 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <button
              type="button"
              onClick={honk}
              title="Give it a honk"
              aria-label="Honk the horn"
              style={{
                background: 'transparent',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                lineHeight: 0,
                filter: 'drop-shadow(0 0 14px rgba(255,176,32,0.18))',
              }}
            >
              <RoadrunnerBadge size={86} />
            </button>
            <div>
              <div style={{ ...chromeWord, fontSize: 27 }}>ROADRUNNER</div>
              <div style={{ ...label, marginTop: 8, letterSpacing: '0.24em' }}>haulage · scotland · v8 16.4</div>
              <div style={{ fontSize: 11, color: 'rgba(245,242,234,0.34)', marginTop: 6, fontFamily: mono }}>
                tap the badge — it honks
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            {draft ? (
              <>
                <button onClick={() => setDraft(null)} style={btnQuiet}>
                  <ArrowLeft size={14} /> Back
                </button>
                <button onClick={download} disabled={busy} style={btnQuiet}>
                  <Download size={14} /> {busy ? 'Making PDF…' : 'Download PDF'}
                </button>
                <button onClick={save} disabled={saving} style={btnAmber}>
                  <Save size={14} /> {saving ? 'Saving…' : 'Save'}
                </button>
              </>
            ) : (
              <button onClick={() => setDraft(newDraft())} style={btnAmber}>
                <Plus size={15} /> New invoice
              </button>
            )}
          </div>
        </div>

        {draft ? (
          <div style={{ display: 'grid', gap: 22, gridTemplateColumns: 'repeat(auto-fit, minmax(430px, 1fr))', alignItems: 'start' }}>
            <div style={{ ...panel, padding: 20 }}>
              <InvoiceEditor draft={draft} onChange={setDraft} />
            </div>
            <div>
              <div style={{ ...label, marginBottom: 10 }}>what they receive</div>
              <div style={{ overflowX: 'auto', paddingBottom: 6 }}>
                <InvoiceSheet ref={sheetRef} invoice={draft} />
              </div>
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
          <div style={{ display: 'grid', gap: 10 }}>
            {invoices.map((invoice) => (
              <div
                key={invoice.id}
                style={{ ...panel, padding: '14px 18px', display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'space-between' }}
              >
                <div style={{ flex: '1 1 260px', minWidth: 0 }}>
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
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span style={{ fontFamily: mono, fontSize: 16, fontWeight: 800 }}>{money(invoice.total)}</span>
                  <button onClick={() => setDraft(invoice)} style={{ ...btnQuiet, padding: '7px 13px' }}>
                    Edit
                  </button>
                  <button
                    onClick={() => remove(invoice)}
                    title="Delete"
                    style={{ background: 'transparent', border: 'none', color: 'rgba(245,242,234,0.35)', cursor: 'pointer', padding: 4 }}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}