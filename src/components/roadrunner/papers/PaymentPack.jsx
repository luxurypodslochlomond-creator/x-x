import React, { useState } from 'react';
import PaymentRequirement from '@/components/roadrunner/papers/PaymentRequirement';
import PaymentPackActions from '@/components/roadrunner/papers/PaymentPackActions';
import HeldForPapers from '@/components/roadrunner/papers/HeldForPapers';
import PaperViewer from '@/components/roadrunner/PaperViewer';
import { packReadiness, packRequirements, requirementsContext } from '@/components/roadrunner/papers/paymentPackRules';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function PaymentPack({ invoice, onChange }) {
  const { t } = useRoadrunnerLanguage();
  const [viewing, setViewing] = useState(null);
  const pack = invoice.payment_pack || {};
  const rows = packRequirements(invoice);
  const readiness = packReadiness(invoice);
  const update = (patch) => onChange({ ...pack, ...patch });
  const changeRow = (id, patch) => update({ requirements: rows.map((row) => row.id === id ? { ...row, checked_at: '', checked_context: '', ...patch } : row) });
  const add = () => update({ requirements: [...rows, { id: crypto.randomUUID(), label: '', scope: '', file_uri: '' }] });
  const confirm = (checked) => update({ confirmed_at: checked ? new Date().toISOString() : '', confirmed_context: checked ? requirementsContext(invoice) : '' });
  return (
    <section id="rr-payment-pack" className="min-w-0 rounded border border-record-ink/20 bg-record-bone p-3 text-record-ink sm:p-4">
      <details>
        <summary className="min-h-11 cursor-pointer py-1">
          <span className="block text-lg font-bold">{t('Payment pack')}</span>
          <span className="block text-sm text-record-muted">{readiness.confirmed ? t('{checked} of {total} recorded requirements reviewed', { checked: readiness.checked, total: rows.length }) : t('Customer requirements still need confirmation.')}</span>
        </summary>
        <p className="my-3 text-sm leading-relaxed">{t('Customer requirements, not guesses from filenames or VAT rates.')}</p>
        <label className="block text-sm font-bold">{t('Requirements source')}
          <input value={pack.source || ''} onChange={(event) => update({ source: event.target.value })} placeholder={t('Order, contract, or customer email reference')} className="my-2 min-h-11 w-full rounded border border-record-ink/20 bg-record-paper px-3 py-2 text-base font-normal text-record-ink" />
        </label>
        <p className="mb-3 text-sm leading-relaxed text-record-muted">{t('Record what this customer requires. This does not determine tax, customs or e-invoicing obligations.')}</p>
        {rows.map((row) => <PaymentRequirement key={row.id} invoice={invoice} row={row} onChange={(patch) => changeRow(row.id, patch)} onRemove={() => update({ requirements: rows.filter((item) => item.id !== row.id) })} onOpen={setViewing} />)}
        <button type="button" onClick={add} className="mb-3 min-h-11 rounded border border-record-ink/25 px-3 py-2 text-sm font-bold">{t('Add required paper')}</button>
        {!rows.length ? <p className="mb-3 text-sm leading-relaxed text-record-ochre">{t('No supporting papers listed. Confirm this against the customer instructions before relying on it.')}</p> : null}
        <label className="my-3 flex min-h-11 items-start gap-3 text-sm leading-relaxed">
          <input type="checkbox" className="mt-1 size-5 shrink-0" checked={readiness.confirmed} disabled={!readiness.canConfirm} onChange={(event) => confirm(event.target.checked)} />
          <span>{t('I checked the customer requirements. Only the papers listed here are requested as supporting documents.')}</span>
        </label>
        {!readiness.canConfirm ? <p className="mb-3 text-sm text-record-muted">{t('Add the invoice number, customer, job lines and a requirements source before confirming.')}</p> : null}
        <p className="my-3 text-sm leading-relaxed text-record-muted">{t('Only record a review after checking the actual file. AI cannot tick this for you.')}</p>
        <HeldForPapers invoice={invoice} />
        <PaymentPackActions invoice={invoice} />
        <p className="mt-3 text-sm leading-relaxed text-record-muted">{t('Save the invoice to keep this checklist on this device. It is not shared with the office or drivers.')}</p>
      </details>
      {viewing ? <PaperViewer doc={viewing} invoice={invoice} onClose={() => setViewing(null)} /> : null}
    </section>
  );
}