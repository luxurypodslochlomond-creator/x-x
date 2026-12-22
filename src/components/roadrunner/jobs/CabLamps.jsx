import React from 'react';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE TELL-TALES, IN THE CAB ───────────────────────────────────────────────
// The strip that used to sit here was three 8px dots in a grey box: correct, and dead. It
// said the numbers without ever looking like the inside of a lorry, which is the one thing a
// man reading his own book in a cab at four in the morning should feel.
//
// A real dash is not decorated, it is moulded. A tell-tale is a lens sunk in a housing: a dark
// dome when it is off, a hot core with a halo on the plastic around it when it is on, and a
// word cut into the panel underneath in letters you can feel with a thumbnail. The counter is
// a drum behind a window, each figure in its own slot with a seam between them. That is all
// this is — no gradients for their own sake, nothing that could not be a moulding.
//
// And it is wired, not painted: a lamp only burns when there is something behind it, and when
// a POD is outstanding the red puts a wash of its own light across the bottom of the plate. The
// panel tells you the state of the week before you have read a single line of it.
const TELLTALES = [
  { key: 'red', word: 'POD outstanding', ink: '#E0242B', core: '#FFD9CE' },
  { key: 'amber', word: 'work in hand', ink: '#FFB020', core: '#FFF3D2' },
  { key: 'green', word: 'paid', ink: '#3FBF8F', core: '#DFFFF3' },
];

// The housing and the lens. Two rings: the moulding the lamp is sunk into, and the glass.
function Telltale({ ink, core, lit, size }) {
  const lens = Math.round(size * 0.52);
  return (
    <span
      aria-hidden
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        borderRadius: '50%',
        flexShrink: 0,
        background: 'radial-gradient(circle at 50% 16%, #2A2436 0%, #17131F 58%, #0B0910 100%)',
        border: '1px solid rgba(0,0,0,0.7)',
        boxShadow: lit
          ? `inset 0 1px 0 rgba(255,255,255,0.16), inset 0 -2px 4px rgba(0,0,0,0.92), 0 0 16px ${ink}55`
          : 'inset 0 1px 0 rgba(255,255,255,0.09), inset 0 -2px 4px rgba(0,0,0,0.92)',
      }}
    >
      <span
        style={{
          width: lens,
          height: lens,
          borderRadius: '50%',
          background: lit
            ? `radial-gradient(circle at 50% 34%, ${core} 0%, ${ink} 48%, ${ink} 100%)`
            : 'radial-gradient(circle at 50% 34%, #2B2333 0%, #14101A 70%, #0A0810 100%)',
          boxShadow: lit
            ? `0 0 6px ${ink}, 0 0 20px ${ink}AA, inset 0 -1px 2px rgba(0,0,0,0.35)`
            : 'inset 0 1px 2px rgba(0,0,0,0.88)',
        }}
      />
    </span>
  );
}

// The drum behind the window: one slot per figure, a seam between the slots.
function Counter({ value, ink, lit }) {
  const figures = String(value ?? 0).padStart(2, '0').split('');
  return (
    <span
      style={{
        display: 'inline-flex',
        padding: '1px 2px',
        borderRadius: 2,
        background: '#08060C',
        border: '1px solid rgba(0,0,0,0.85)',
        boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.95), 0 1px 0 rgba(255,255,255,0.05)',
      }}
    >
      {figures.map((figure, i) => (
        <span
          key={i}
          style={{
            width: 12,
            textAlign: 'center',
            fontFamily: mono,
            fontSize: 12.5,
            fontWeight: 800,
            lineHeight: 1.5,
            color: lit ? ink : 'rgba(245,242,234,0.26)',
            textShadow: lit ? `0 0 8px ${ink}88` : 'none',
            background: 'linear-gradient(180deg, rgba(255,255,255,0.07), rgba(0,0,0,0.22))',
            borderLeft: i ? '1px solid rgba(255,255,255,0.05)' : 'none',
          }}
        >
          {figure}
        </span>
      ))}
    </span>
  );
}

export default function CabLamps({ counts = {}, drivers = [], narrow = false }) {
  const { t } = useRoadrunnerLanguage();
  const alarm = Number(counts.red) > 0;
  // ── ONE LINE PER HAND, ONLY WHEN THERE IS MORE THAN ONE HAND ────────────────
  // The crew strip appears the moment a name is typed on a job, and never before. A man with
  // one truck keeps the dash he has always had, unchanged, with nothing to learn and nothing
  // to switch off — which is the whole reason this is a reading of the sheet and not a fleet
  // screen. The unnamed row is the book's own work, kept last.
  const crew = drivers.some((row) => row.name) ? drivers : [];

  return (
    <section
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 4,
        marginBottom: 18,
        padding: narrow ? '11px 12px 12px' : '13px 16px 14px',
        background: `linear-gradient(180deg, #1B1726 0%, ${RR.cab} 62%, #050409 100%)`,
        border: '1px solid rgba(0,0,0,0.72)',
        boxShadow:
          'inset 0 1px 0 rgba(255,255,255,0.07), inset 0 -16px 26px -18px rgba(0,0,0,1), 0 12px 26px -20px #000',
      }}
    >
      {/* The light the dash throws up onto its own moulding. */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: 'radial-gradient(120% 84% at 50% -22%, rgba(255,176,32,0.11), transparent 62%)',
        }}
      />
      {/* A POD still out is the one thing on this sheet that costs money every day it sits
          there, so the plate takes a wash of the red lamp's own light until it is cleared. */}
      {alarm ? (
        <div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background: 'radial-gradient(58% 100% at 10% 122%, rgba(224,36,43,0.20), transparent 72%)',
          }}
        />
      ) : null}

      <div style={{ position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: narrow ? 9 : 11 }}>
          <span
            style={{
              fontFamily: mono,
              fontSize: 8,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'rgba(245,242,234,0.34)',
              textShadow: '0 1px 0 rgba(0,0,0,0.9)',
            }}
          >
            {t('lamps')}
          </span>
          <span aria-hidden style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)' }} />
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: narrow ? '10px 15px' : '12px 30px',
          }}
        >
          {TELLTALES.map((telltale) => {
            const lit = Number(counts[telltale.key]) > 0;
            return (
              <div key={telltale.key} style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                <Telltale ink={telltale.ink} core={telltale.core} lit={lit} size={narrow ? 21 : 26} />
                <div style={{ minWidth: 0 }}>
                  <Counter value={counts[telltale.key]} ink={telltale.ink} lit={lit} />
                  <div
                    style={{
                      marginTop: 3,
                      fontFamily: condensed,
                      fontWeight: 800,
                      fontSize: narrow ? 8 : 8.5,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      lineHeight: 1.2,
                      color: lit ? 'rgba(245,242,234,0.80)' : 'rgba(245,242,234,0.30)',
                      textShadow: '0 1px 0 rgba(0,0,0,0.9)',
                    }}
                  >
                    {t(telltale.word)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {crew.length ? (
          <div
            style={{
              marginTop: 12,
              paddingTop: 9,
              borderTop: '1px solid rgba(255,255,255,0.07)',
              display: 'grid',
              gap: 7,
            }}
          >
            {crew.map((row) => (
              <div key={row.name || 'unnamed'} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <span
                  style={{
                    flex: 1,
                    minWidth: 0,
                    fontFamily: condensed,
                    fontSize: narrow ? 10 : 11,
                    fontWeight: 800,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: row.name ? 'rgba(245,242,234,0.80)' : 'rgba(245,242,234,0.38)',
                    textShadow: '0 1px 0 rgba(0,0,0,0.9)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {row.name || t('unnamed')}
                </span>
                {TELLTALES.map((telltale) => {
                  const lit = Number(row.counts[telltale.key]) > 0;
                  return (
                    <span key={telltale.key} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Telltale ink={telltale.ink} core={telltale.core} lit={lit} size={narrow ? 12 : 14} />
                      <span
                        style={{
                          fontFamily: mono,
                          fontSize: 10.5,
                          fontWeight: 800,
                          color: lit ? telltale.ink : 'rgba(245,242,234,0.24)',
                          textShadow: lit ? `0 0 8px ${telltale.ink}66` : 'none',
                        }}
                      >
                        {row.counts[telltale.key]}
                      </span>
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}