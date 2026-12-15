import React from 'react';
import { ROADRUNNER_PAINTING, ROADRUNNER_PAINTING_ALT } from '@/components/roadrunner/roadrunnerPainting';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function RoadrunnerPaintedCover() {
  const { t } = useRoadrunnerLanguage();
  return (
    <figure className="rrf-painted-cover">
      <img className="rrf-painting" src={ROADRUNNER_PAINTING} alt={t(ROADRUNNER_PAINTING_ALT)} width="768" height="1024" fetchPriority="high" decoding="async" />
      <figcaption className="rrf-painted-caption">
        <h1 className="rrf-painted-title rrf-western">Roadrunner</h1>
        <p className="rrf-painted-note">{t('the book’s own painting · 2026')}</p>
      </figcaption>
    </figure>
  );
}