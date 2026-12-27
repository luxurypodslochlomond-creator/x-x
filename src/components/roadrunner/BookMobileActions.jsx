import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { BookMark, PaperMark, PlusMark, ShareMark } from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { money } from '@/components/roadrunner/invoiceTotals';

export default function BookMobileActions({ editing, busy, saving, total, onNew, onBack, onDownload, onSave, onShare }) {
  const { t } = useRoadrunnerLanguage();
  return (
    <section className="rrf-book-actions" aria-label={t('the book')}>
      {editing && Number.isFinite(total) ? <div className="rrf-book-total"><span>{t('ticket total')}</span><strong>{money(total)}</strong></div> : null}
      <div className="rrf-book-action-row">
        {editing ? <>
          <button type="button" className="rrf-tool-action" onClick={onBack}><ArrowLeft size={19} /><span>{t('Back')}</span></button>
          <button type="button" className="rrf-tool-action" onClick={onDownload} disabled={busy} aria-busy={busy}><PaperMark size={20} tone="currentColor" /><span>{t(busy ? 'Making PDF…' : 'Download PDF')}</span></button>
          <button type="button" className="rrf-tool-action is-primary" onClick={onSave} disabled={saving} aria-busy={saving}><BookMark size={20} tone="currentColor" /><span>{t(saving ? 'Saving…' : 'Save')}</span></button>
        </> : <>
          <button type="button" className="rrf-tool-action is-primary" onClick={onNew}><PlusMark size={22} tone="currentColor" /><span>{t('New invoice')}</span></button>
          <button type="button" className="rrf-tool-action" onClick={onShare}><ShareMark size={21} tone="currentColor" /><span>{t('Share')}</span></button>
        </>}
      </div>
    </section>
  );
}