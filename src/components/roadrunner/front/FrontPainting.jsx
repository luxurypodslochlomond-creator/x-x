import React from 'react';
import useNarrow from '@/components/roadrunner/useNarrow';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── WHAT I WOULD WANT, AND WHY IT IS A PRINT ────────────────────────────────
// Brian, 29 December: "what would you want bro?"
//
// A photograph of a machine, painted or otherwise, is an illustration, and an illustration is
// polite. So there is no photograph in this cover at all. It is a two-ink print cut out of the
// page itself: cobalt for the sky, black for the mass, bare paper for the light and for the man.
// Nothing is blended, nothing glows, nothing is rendered — every shape is either ink or paper,
// which is what a linocut is and why it cannot look like a picture of a lorry.
//
// The eight cells are still the 16 litre, and still never named: eight bars, one seam each, the
// height of a building. The man is the only piece of paper standing in the black, and he is the
// smallest thing on the sheet, because the point is the weight and not the hero.
//
// Both inks are printed slightly out of true, in different directions, because they were laid
// down by hand on a cheap press. That misregistration is the punk: not flames or skulls, but a
// print that admits it was made by somebody in a shed with a knife and one sheet of board.
const INK = '#111013';
const COLD = '#1D3E6B';
const PAPER = '#E9E2D0';

const CELLS = Array.from({ length: 8 }, (_, i) => 330 + i * 62);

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
        padding: narrow ? '18px 14px 22px' : '34px 34px 40px',
      }}
    >
      <div style={{ width: '100%', maxWidth: narrow ? 520 : 820 }}>
        <div
          style={{
            position: 'relative',
            aspectRatio: '1 / 1',
            overflow: 'hidden',
            background: PAPER,
            border: '1px solid rgba(255,255,255,0.18)',
            boxShadow: '0 26px 60px rgba(0,0,0,0.6)',
          }}
        >
          <svg
            viewBox="0 0 1000 1000"
            role="img"
            aria-label={t('A two-ink print: a flat-fronted unit coupled to eight tall cells under a hard sun, one man standing at the coupling, cut out of the paper.')}
            style={{ display: 'block', width: '100%', height: '100%' }}
          >
            <defs>
              <filter id="rr-cold-ink" x="-6%" y="-6%" width="112%" height="112%">
                <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" seed="11" result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" xChannelSelector="R" yChannelSelector="G" />
              </filter>
              <filter id="rr-black-ink" x="-6%" y="-6%" width="112%" height="112%">
                <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="3" seed="3" result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="8" xChannelSelector="R" yChannelSelector="G" />
              </filter>
              <pattern id="rr-screen" width="6" height="6" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="1.1" fill={INK} opacity="0.4" />
              </pattern>
            </defs>

            {/* the first ink: the sky, laid down whole */}
            <g filter="url(#rr-cold-ink)">
              <rect x="-20" y="-20" width="1040" height="740" fill={COLD} />
            </g>
            <rect x="0" y="0" width="1000" height="700" fill="url(#rr-screen)" opacity="0.5" />

            {/* the sun, bitten out of the blue so it is paper rather than light */}
            <circle cx="884" cy="152" r="74" fill={PAPER} />

            {/* the second ink: the machine, the cells and the ground as one mass */}
            <g filter="url(#rr-black-ink)">
              {/* ground */}
              <rect x="-20" y="694" width="1040" height="330" fill={INK} />

              {/* eight cells, each with one seam of paper down its face */}
              {CELLS.map((x, index) => (
                <g key={x}>
                  <rect x={x} y="236" width="50" height="466" fill={INK} />
                  <rect x={x + 24} y="252" width="2.5" height="430" fill={PAPER} opacity={index === 7 ? 0.9 : 0.75} />
                </g>
              ))}

              {/* the unit: flat front, short nose, deep bumper */}
              <path d="M78 700 L78 566 L96 530 L252 530 L268 566 L268 700 Z" fill={INK} />
              <rect x="60" y="686" width="230" height="26" fill={INK} />
              <circle cx="120" cy="694" r="38" fill={INK} stroke={PAPER} strokeWidth="7" />
              <circle cx="232" cy="694" r="38" fill={INK} stroke={PAPER} strokeWidth="7" />
            </g>

            {/* the windscreen and the man: the only paper left standing in the black */}
            <rect x="104" y="556" width="136" height="66" fill={PAPER} opacity="0.92" />
            <g fill={PAPER}>
              <circle cx="296" cy="612" r="9" />
              <path d="M287 626 L306 626 L310 700 L283 700 Z" />
            </g>

            {/* the name, set bigger than the sheet and cut off by it */}
            <text
              x="-10"
              y="960"
              fill={PAPER}
              style={{
                fontFamily: condensed,
                fontSize: 176,
                fontWeight: 800,
                letterSpacing: '-6px',
              }}
            >
              {t('Full load')}
            </text>
          </svg>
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
            {t('cut, not photographed')}
          </span>
        </div>
      </div>
    </figure>
  );
}