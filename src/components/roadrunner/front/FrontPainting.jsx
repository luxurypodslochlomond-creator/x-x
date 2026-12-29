import React from 'react';
import useNarrow from '@/components/roadrunner/useNarrow';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE PAINTING, AND WHAT IT IS ALLOWED TO SAY ─────────────────────────────
// Brian, 29 December: "future tech for transportation but not forgetting Scania v8 16 litre,
// but that's subtle… coolasfuck muscle and power… sunshine and blue skies but not like photo
//… activist cowboy… not cliche, hate that word."
//
// So the engine is not in the picture as an engine. It is in the picture as architecture: eight
// vertical steel cells on the chassis, each one the height of a building, and nobody on the page
// is told they are cylinders. A man who knows will count them. A man who does not still sees a
// machine that could not be moved by anything smaller than itself.
//
// The sun is the whole sky rather than a sunset, because a sunset is a postcard and this is a
// working day. The man is small, at the coupling, with his back to us — the picture is about the
// weight of the work, not about a hero. Punk here is the crop and the flat cobalt, not flames.
//
// And the one word under it does the job the picture cannot: painted, not photographed. The same
// promise the drawings below already make, so nothing on the front door pretends to be a photo.
const PAINTING =
  'https://media.base44.com/images/public/6889f31e76713b9cd47e043c/d1c0d6e1be75008e132b00712c8224c5_generated_image.png';

export default function FrontPainting() {
  const narrow = useNarrow(760);
  const { t } = useRoadrunnerLanguage();

  return (
    <figure
      style={{
        margin: 0,
        position: 'relative',
        overflow: 'hidden',
        background: RR.cab,
        borderBottom: '1px solid rgba(0,0,0,0.55)',
      }}
    >
      <img
        src={PAINTING}
        alt={t('A painted haulage yard: a flat-fronted unit coupled to eight tall steel cells, one man at the coupling, a wide blue sky.')}
        style={{
          display: 'block',
          width: '100%',
          height: narrow ? 'auto' : 'clamp(320px, 44vw, 620px)',
          objectFit: 'cover',
          objectPosition: narrow ? '62% 50%' : '50% 50%',
        }}
      />

      <figcaption
        style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: 12,
          padding: narrow ? '8px 16px 10px' : '10px 34px 12px',
          borderTop: '1px solid rgba(255,255,255,0.12)',
        }}
      >
        <span
          style={{
            fontFamily: mono,
            fontSize: 9,
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: RR.faint,
          }}
        >
          {t('the work ahead')}
        </span>
        <span
          style={{
            fontFamily: mono,
            fontSize: 9,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: RR.dim,
          }}
        >
          {t('painted, not photographed')}
        </span>
      </figcaption>
    </figure>
  );
}