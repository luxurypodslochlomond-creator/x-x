import React from 'react';
import { Link } from 'react-router-dom';
import { ShareMark } from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function RoadrunnerFrontActions({ onShare }) {
  const { t } = useRoadrunnerLanguage();
  return (
    <section className="rrf-workbench">
      <p className="rrf-purpose">{t('every load priced · out as a pdf')}</p>
      <Link to="/AdminRoadrunnerInvoices" className="rrf-open-book"><span>{t('open the book')}</span><span aria-hidden="true">↗</span></Link>
      <p className="rrf-private">{t('private to the haulier whose book it is')}</p>
      <div className="rrf-small-actions">
        <button type="button" onClick={onShare}><ShareMark size={18} tone="currentColor" />{t('send the card')}</button>
      </div>
    </section>
  );
}