import React from 'react';
import { packLoads, PACK_STATES, requirementState, reviewContext } from '@/components/roadrunner/papers/paymentPackRules';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function PaymentRequirement({ invoice, row, onChange, onRemove, onOpen }) {
  const { t } = useRoadrunnerLanguage();
  const loads = packLoads(invoice);
  const state = requirementState(invoice, row);
  const doc = (invoice.documents || []).find((paper) => paper.file_uri && paper.file_uri === row.file_uri);
  const scopeExists = row.scope === 'invoice' || loads.some((load) => load.value === row.scope);
  const canReview = Boolean(doc && String(invoice.payment_pack?.source || '').trim() && !['label', 'scope'].includes(state));
  const input = 'min-h-11 w-full rounded border border-record-ink/20 bg-record-paper px-3 py-2 text-base text-record-ink';
  return (
    <fieldset className="min-w-0 space-y-3 border-t border-record-ink/15 py-4">
      <legend className="sr-only">{t('Required paper')}</legend>
      <label className="block space-y-1 text-sm font-bold">{t('Required paper')}
        <input value={row.label || ''} onChange={(event) => onChange({ label: event.target.value })} className={input} />
      </label>
      <label className="block space-y-1 text-sm">{t('For which load?')}
        <select value={row.scope || ''} onChange={(event) => onChange({ scope: event.target.value })} className={input}>
          <option value="">{t('Choose a load')}</option>
          <option value="invoice">{t('Whole invoice')}</option>
          {row.scope && !scopeExists ? <option value={row.scope} disabled>{t('Load changed or not selected')}</option> : null}
          {loads.map((load) => <option key={load.value} value={load.value}>{load.label}</option>)}
        </select>
      </label>
      <label className="block space-y-1 text-sm">{t('Supporting file')}
        <select value={row.file_uri || ''} onChange={(event) => onChange({ file_uri: event.target.value })} className={input}>
          <option value="">{t('Choose an attached file')}</option>
          {row.file_uri && !doc ? <option value={row.file_uri} disabled>{t('File removed or unavailable')}</option> : null}
          {(invoice.documents || []).filter((paper) => paper.file_uri).map((paper) => <option key={paper.file_uri} value={paper.file_uri}>{paper.name}</option>)}
        </select>
      </label>
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className={state === 'checked' ? 'font-bold text-record-botanical' : 'font-bold text-record-ochre'}>{t(PACK_STATES[state])}</span>
        <button type="button" disabled={!doc} onClick={() => onOpen(doc)} className="min-h-11 px-2 underline disabled:opacity-40">{t('Open original')}</button>
      </div>
      <label className="flex min-h-11 items-start gap-3 text-sm leading-relaxed">
        <input type="checkbox" checked={state === 'checked'} disabled={!canReview} className="mt-1 size-5 shrink-0" onChange={(event) => onChange({ checked_at: event.target.checked ? new Date().toISOString() : '', checked_context: event.target.checked ? reviewContext(invoice, row) : '' })} />
        <span>{t('I checked the original: legible, correct load and reference, with any required signature.')}</span>
      </label>
      <button type="button" onClick={onRemove} className="min-h-11 text-sm text-record-red underline">{t('Remove requirement')}</button>
    </fieldset>
  );
}