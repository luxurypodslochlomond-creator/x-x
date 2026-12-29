import React from 'react';
import useNarrow from '@/components/roadrunner/useNarrow';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── PUNK IS IN THE PRINT, NOT IN THE PAINT ──────────────────────────────────
// Brian, 29 December: "its shoot bro haha not cowboy punk."
//
// He is right, and the fault was mine: a painterly picture of a big machine is a nice
// illustration, and a nice illustration is the opposite of punk. Punk was never a subject.
// It was a way of making things — two inks instead of a photograph, laid down by hand and
// slightly out of register, on cheap board, with the name set bigger than the format allows
// so it gets cut off by the edge. The machine can stay exactly as it is painted. What changes
// is how it is printed.
//
// So: one cold ink over the picture, one warm ink screened back through it, a second pass of
// the same image a few pixels off true so the edges ghost, and a dot screen over the lot at
// print size. The 16 litre is still nowhere in the type — but the picture is now a sleeve
// somebody printed in a shed, which is the only place it could honestly have come from.
const PAINTING =
  'https://media.base44.com/images/public/6889f31e76713b9cd47e043c/d1c0d6e1be75008e132b00712c8224c5_generated_image.png';

const INK = '#0D0D10';
const COLD = '#1D3E6B';
const WARM = '#E8B34A';
const BONE = '#F4EFE4';

export default function FrontPainting() {
  const narrow = useNarrow(760);
  const { t } = useRoadrunnerLanguage();
  const frame = narrow ? '38% 40%' : '44% 40%';

  return (
    <figure
      style={{
        margin: 0,
        background: RR.cab,
        borderBottom: '1px solid rgba(0,0,0,0.55)',
        display: 'flex',
        justifyContent: 'center',
        padding: narrow ? '18px 14px 22px' : '34px 34px 40px',
      }}
    >
      <div style={{ width: '100%', maxWidth: narrow ? 520 : 820 }}>
        <div
          style={{
            position: 'relative',
            aspectRatio: '1 / 1',
            overflow: 'hidden',
            background: INK,
            border: '1px solid rgba(255,255,255,0.18)',
            boxShadow: '0 26px 60px rgba(0,0,0,0.6)',
          }}
        >
          {/* the first ink: the picture knocked back to tone */}
          <img
            src={PAINTING}
            alt=""
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: frame,
              filter: 'grayscale(1) contrast(1.5) brightness(0.92)',
              transform: 'scale(1.07) rotate(-0.7deg)',
            }}
          />
          <span aria-hidden="true" style={{ position: 'absolute', inset: 0, background: COLD, mixBlendMode: 'multiply', opacity: 0.9 }} />
          <span aria-hidden="true" style={{ position: 'absolute', inset: 0, background: WARM, mixBlendMode: 'screen', opacity: 0.3 }} />

          {/* the second pass, laid down out of register — the honest mistake of a cheap print */}
          <img
            src={PAINTING}
            alt={t('A painted haulage yard: a flat-fronted unit coupled to eight tall steel cells, one man at the coupling, a wide blue sky.')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: frame,
              filter: 'grayscale(1) contrast(2.3)',
              mixBlendMode: 'screen',
              opacity: 0.32,
              transform: 'translate(3px, -2px) scale(1.07) rotate(-0.7deg)',
            }}
          />

          {/* the dot screen, at print size rather than screen size */}
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: 'radial-gradient(rgba(0,0,0,0.55) 0.5px, transparent 0.6px)',
              backgroundSize: '3px 3px',
              mixBlendMode: 'multiply',
              opacity: 0.5,
            }}
          />

          {/* the name, set bigger than the format and cut off by it */}
          <span
            style={{
              position: 'absolute',
              left: narrow ? -4 : -8,
              bottom: narrow ? -8 : -18,
              fontFamily: condensed,
              fontSize: narrow ? 84 : 'clamp(96px, 11.5vw, 184px)',
              fontWeight: 800,
              letterSpacing: '-0.05em',
              lineHeight: 0.78,
              textTransform: 'uppercase',
              color: BONE,
              whiteSpace: 'nowrap',
              textShadow: '2px 2px 0 rgba(0,0,0,0.28)',
            }}
          >
            {t('Full load')}
          </span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12, marginTop: narrow ? 10 : 12 }}>
          <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: RR.faint }}>
            RR 001
          </span>
          <span
            style={{
              fontFamily: mono,
              fontSize: 9,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: RR.dim,
              border: '1px solid rgba(255,255,255,0.28)',
              padding: '4px 8px',
              transform: 'rotate(-1.4deg)',
            }}
          >
            {t('painted, not photographed')}
          </span>
        </div>
      </div>
    </figure>
  );
}