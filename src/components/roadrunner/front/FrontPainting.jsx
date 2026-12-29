import React from 'react';
import useNarrow from '@/components/roadrunner/useNarrow';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── WHY IT DID NOT READ AS A COVER ──────────────────────────────────────────
// Brian, 29 December: "why cant look like art album cover coolasfuck?"
//
// Because a cover is not a picture, it is an object. The painting was sitting edge to edge
// across the room like a banner on a fence, with a caption bar under it — the shape of a
// website, not the shape of a sleeve. A sleeve is square, it has a board around it, and the
// name is printed into that board rather than floating under the artwork.
//
// So it is a sleeve now: one square, one board, one title set as large as the machine, a
// catalogue number, and the one honest line of small print. Nothing else on the front door
// is allowed to be that loud, which is what makes it a cover rather than decoration.
//
// The title is not the product's name — the masthead already says that. It is the painting's
// own name, the way a record has one: FULL LOAD. Two words a haulier uses every day and a
// sleeve can carry without explaining itself. The 16 litre is still nowhere in the type.
const PAINTING =
  'https://media.base44.com/images/public/6889f31e76713b9cd47e043c/d1c0d6e1be75008e132b00712c8224c5_generated_image.png';

export default function FrontPainting() {
  const narrow = useNarrow(760);
  const { t } = useRoadrunnerLanguage();

  return (
    <figure
      style={{
        margin: 0,
        background: RR.cab,
        borderBottom: '1px solid rgba(0,0,0,0.55)',
        display: 'flex',
        justifyContent: 'center',
        padding: narrow ? '18px 16px 20px' : '34px 34px 38px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: narrow ? 520 : 820,
          border: '1px solid rgba(255,255,255,0.16)',
          boxShadow: '0 24px 60px rgba(0,0,0,0.55)',
          background: RR.cab,
        }}
      >
        <div style={{ position: 'relative', aspectRatio: '1 / 1', overflow: 'hidden' }}>
          <img
            src={PAINTING}
            alt={t('A painted haulage yard: a flat-fronted unit coupled to eight tall steel cells, one man at the coupling, a wide blue sky.')}
            style={{
              display: 'block',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: narrow ? '38% 50%' : '44% 50%',
            }}
          />
        </div>

        {/* the board the name is printed on, the way a sleeve carries it */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 14,
            padding: narrow ? '12px 14px 14px' : '16px 20px 18px',
            borderTop: '1px solid rgba(255,255,255,0.16)',
          }}
        >
          <span
            style={{
              fontFamily: condensed,
              fontSize: narrow ? 46 : 'clamp(52px, 5.4vw, 82px)',
              fontWeight: 800,
              letterSpacing: '-0.035em',
              lineHeight: 0.82,
              textTransform: 'uppercase',
              color: RR.bone,
            }}
          >
            {t('Full load')}
          </span>

          <span
            style={{
              fontFamily: mono,
              fontSize: 9,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: RR.faint,
              textAlign: 'right',
              lineHeight: 1.7,
            }}
          >
            RR 001
            <br />
            {t('painted, not photographed')}
          </span>
        </div>
      </div>
    </figure>
  );
}