import React from 'react';
import { ShareMark } from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function RoadrunnerFrontActions({ onShare }) {
  const { t } = useRoadrunnerLanguage();
  return (
    <section className="rrf-workbench">
      {/* ── THE SIGN CAME OFF THE YARD ─────────────────────────────────────────────
          Brian, 15 December: "open the book at bottom don't need as have in navigation".
          He is right: the rail above already carries THE BOOK as a lit door, so the big
          plate at the foot was a second door to the same room, and the painting had to
          share its space with it. What is left under the painting is the one thing the
          rail cannot say — that this book is nobody else's — and the way to send it on. */}
      <p className="rrf-private">{t('private to the haulier whose book it is')}</p>
      <div className="rrf-small-actions">
        <button type="button" onClick={onShare}><ShareMark size={18} tone="currentColor" />{t('send the card')}</button>
      </div>
    </section>
  );
}