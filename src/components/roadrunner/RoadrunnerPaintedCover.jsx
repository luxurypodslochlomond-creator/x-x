import React from 'react';
import { ROADRUNNER_PAINTING, ROADRUNNER_PAINTING_ALT } from '@/components/roadrunner/roadrunnerPainting';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function RoadrunnerPaintedCover() {
  const { t } = useRoadrunnerLanguage();
  return (
    <figure className="rrf-painted-cover">
      <img className="rrf-painting" src={ROADRUNNER_PAINTING} alt={t(ROADRUNNER_PAINTING_ALT)} width="768" height="1024" fetchPriority="high" decoding="async" />
      <h1 className="rrf-painted-title rrf-western" aria-label="Roadrunner" lang="en" dir="ltr"><span>ROAD</span><span>RUNNER</span></h1>
    </figure>
  );
}