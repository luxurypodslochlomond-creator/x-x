import React from 'react';
import BookSign from '@/components/roadrunner/BookSign';
import { ShareMark } from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function RoadrunnerFrontActions({ onShare }) {
  const { t } = useRoadrunnerLanguage();
  return (
    <section className="rrf-workbench">
      {/* The line that used to sit here — "every load priced · out as a pdf" — was a spec
          sheet pinned above a painting. The painting, the lit sign and the one line under it
          say the same thing without a product description, so it is gone. */}
      <BookSign />
      <p className="rrf-private">{t('private to the haulier whose book it is')}</p>
      <div className="rrf-small-actions">
        <button type="button" onClick={onShare}><ShareMark size={18} tone="currentColor" />{t('send the card')}</button>
      </div>
    </section>
  );
}