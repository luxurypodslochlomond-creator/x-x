import React from 'react';
import { ROADRUNNER_PAINTING, ROADRUNNER_PAINTING_ALT } from '@/components/roadrunner/roadrunnerPainting';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function RoadrunnerPaintedCover() {
  const { t } = useRoadrunnerLanguage();
  return (
    <figure className="rrf-painted-cover">
      {/* ── THE PICTURE EXPLAINS ITSELF ──────────────────────────────────────────
          Brian, 15 December: take the sentence off the painting and bring the lid up. He is
          right, and for the reason a signwriter would give: a line of small type under a
          picture is a museum label, and this is a yard. The painting is the thing; a caption
          telling a haulier it is "the book's own painting" is the product talking about
          itself underneath its own best work. So the picture runs to the edge of the paper
          and the back of the motor comes straight up under it — nothing between the work and
          the lid. The alt text stays, because that sentence was never for the eye anyway. */}
      <img className="rrf-painting" src={ROADRUNNER_PAINTING} alt={t(ROADRUNNER_PAINTING_ALT)} width="800" height="1000" fetchPriority="high" decoding="async" />
    </figure>
  );
}