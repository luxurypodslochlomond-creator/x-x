import React from 'react';
import BookSign from '@/components/roadrunner/BookSign';
import { ShareMark } from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function RoadrunnerFrontActions({ onShare }) {
  const { t } = useRoadrunnerLanguage();
  return (
    <section className="rrf-workbench">
      <p className="rrf-purpose">{t('every load priced · out as a pdf')}</p>
      <BookSign />
      <p className="rrf-private">{t('private to the haulier whose book it is')}</p>
      <div className="rrf-small-actions">
        <button type="button" onClick={onShare}><ShareMark size={18} tone="currentColor" />{t('send the card')}</button>
      </div>
    </section>
  );
}