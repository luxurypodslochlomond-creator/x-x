import React from 'react';
import { ROADRUNNER_PAINTING, ROADRUNNER_PAINTING_WIDE, ROADRUNNER_PAINTING_ALT } from '@/components/roadrunner/roadrunnerPainting';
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
      {/* ── TWO PAINTINGS, ONE YARD ──────────────────────────────────────────────
          A portrait plate cannot fill a desktop screen and a panorama cannot fill a phone,
          so the browser is given both and picks one: the wide painting above 900px, the
          portrait in the hand. Only the one being shown is downloaded. */}
      <picture>
        <source media="(min-width: 900px)" srcSet={ROADRUNNER_PAINTING_WIDE} />
        <img className="rrf-painting" src={ROADRUNNER_PAINTING} alt={t(ROADRUNNER_PAINTING_ALT)} width="800" height="1000" fetchPriority="high" decoding="async" />
      </picture>
    </figure>
  );
}