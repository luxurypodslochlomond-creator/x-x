import React from 'react';
import { packReadiness, packScopeLabel, PACK_STATES } from '@/components/roadrunner/papers/paymentPackRules';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function PaymentPackSheet({ invoice, sheetRef }) {
  const { t } = useRoadrunnerLanguage();
  const readiness = packReadiness(invoice);
  return (
    <article ref={sheetRef} data-no-translate className="bg-record-paper p-8 font-body text-record-ink" style={{ width: 780 }}>
      <p className="mb-3 text-sm font-bold">roadrunner19 · {t('Current invoice draft')}</p>
      <h1 className="mb-3 text-3xl font-bold">{t('Payment paperwork checklist')}</h1>
      <p className="text-xl">{invoice.invoice_number || t('Not recorded')} · {invoice.customer_name || t('Not recorded')}</p>
      <p className="mt-3 text-sm">{t('Generated')}: {new Date().toLocaleString()}</p>
      <p className="mt-3 whitespace-pre-wrap text-sm">{t('Requirements source')}: {invoice.payment_pack?.source || t('Not recorded')}</p>
      <p className="my-4 font-bold">{t(readiness.confirmed ? 'Customer requirements confirmed by the operator.' : 'Customer requirements still need confirmation.')}</p>
      {readiness.rows.length ? <ol className="space-y-4">
        {readiness.rows.map((row, index) => {
          const doc = (invoice.documents || []).find((paper) => paper.file_uri === row.file_uri);
          return <li key={row.id} className="border-t border-record-ink/20 pt-3 text-sm leading-relaxed">
            <strong className="block">{index + 1}. {row.label || t('Unnamed paper')} · {t(PACK_STATES[row.state])}</strong>
            <span className="block">{t('Scope')}: {row.scope === 'invoice' ? t('Whole invoice') : packScopeLabel(invoice, row)}</span>
            <span className="block">{t('File')}: {doc?.name || t('Not recorded')}</span>
            <span className="block">{t('Recorded review time')}: {row.state === 'checked' ? row.checked_at : t('Not recorded')}</span>
          </li>;
        })}
      </ol> : <p className="my-4 text-sm">{t('No supporting papers listed. Confirm this against the customer instructions before relying on it.')}</p>}
      <p className="mt-6 border-t border-record-ink/20 pt-4 text-sm">{t('A recorded review is not independent verification, legal clearance or confirmation of payment.')}</p>
      <p className="mt-2 text-sm">{t('Send the actual invoice and supporting files separately. This PDF is only the checklist, not the documents.')}</p>
    </article>
  );
}