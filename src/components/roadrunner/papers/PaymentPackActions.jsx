import React, { useRef, useState } from 'react';
import downloadInvoicePdf from '@/components/roadrunner/downloadInvoicePdf';
import PaymentPackSheet from '@/components/roadrunner/papers/PaymentPackSheet';
import { missingPapersText, packReadiness } from '@/components/roadrunner/papers/paymentPackRules';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function PaymentPackActions({ invoice }) {
  const { t } = useRoadrunnerLanguage();
  const sheetRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState('');
  const [manual, setManual] = useState('');
  const [error, setError] = useState('');
  const request = missingPapersText(invoice, t);
  const copy = async () => {
    setManual('');
    try { await navigator.clipboard.writeText(request); setCopied(request); }
    catch { setManual(request); }
  };
  const download = async () => {
    setBusy(true); setError('');
    try {
      const name = String(invoice.invoice_number || 'invoice').replace(/[^a-z0-9_-]/gi, '-');
      await downloadInvoicePdf(sheetRef.current, `${name}-paperwork-checklist.pdf`);
    } catch { setError('The checklist could not be made. Try again.'); }
    finally { setBusy(false); }
  };
  const button = 'min-h-11 rounded border border-record-ink/25 px-3 py-2 text-left text-sm font-bold disabled:opacity-40';
  return (
    <div className="space-y-3 border-t border-record-ink/15 pt-3">
      <div className="flex flex-wrap gap-2">
        <button type="button" className={button} onClick={download} disabled={busy}>{t(busy ? 'Making checklist…' : 'Download checklist PDF')}</button>
        <button type="button" className={button} onClick={copy} disabled={packReadiness(invoice).complete}>{t(copied === request ? 'Copied' : 'Copy missing-paper request')}</button>
      </div>
      {error ? <p role="alert" className="text-sm text-record-red">{t(error)}</p> : null}
      {manual ? <label className="block text-sm">{t('Could not copy. Select and copy the request below.')}<textarea readOnly value={manual} onFocus={(event) => event.currentTarget.select()} rows={7} className="mt-2 w-full rounded border border-record-ink/25 bg-record-paper p-3 text-record-ink" /></label> : null}
      <p className="text-sm leading-relaxed text-record-muted">{t('Send the actual invoice and supporting files separately. This PDF is only the checklist, not the documents.')}</p>
      <div aria-hidden="true" style={{ position: 'fixed', left: -12000, top: 0, pointerEvents: 'none' }}><PaymentPackSheet invoice={invoice} sheetRef={sheetRef} /></div>
    </div>
  );
}