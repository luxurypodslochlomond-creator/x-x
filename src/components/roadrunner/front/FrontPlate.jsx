import React, { useEffect, useState } from 'react';
import { ROADRUNNER_PAINTING, ROADRUNNER_PAINTING_WIDE, ROADRUNNER_PAINTING_ALT } from '@/components/roadrunner/roadrunnerPainting';
import useV8Audio from '@/hooks/useV8Audio';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE PLATE ─────────────────────────────────────────────────────────────────
// Brian, 29 December: "needs to be more custom and beyond any web 2 or web 3… not cheesy
// windscreen obvious… show cowboys we mean business."
//
// Every software page opens with a hero and a rounded card under it. This one opens with the
// motor, and then a coachbuilder's plate bolted across her bottom edge: engraved capitals, a
// hairline rule, four rivets, and the three facts that make her the machine the book is named
// after. Not a gauge, not a windscreen, not a dashboard — the plate a man has riveted to his
// own chassis. That is the one thing on the internet that cannot be borrowed from a template.
//
// The plate says only what is true: the engine, the form, and where the book lives. It does not
// say a maker's name, because the painting deliberately carries none, and it does not claim a
// figure about his work, because on a first visit there is no work to claim.
export default function FrontPlate() {
  const { t } = useRoadrunnerLanguage();
  const beep = useV8Audio();
  const [running, setRunning] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const onMotor = (event) => setRunning(Boolean(event.detail?.playing));
    window.addEventListener('roadrunner:motor', onMotor);
    return () => window.removeEventListener('roadrunner:motor', onMotor);
  }, []);

  const sound = async () => {
    setError('');
    try {
      await beep();
    } catch {
      setError(t('Sound could not start. Tap again to retry.'));
    }
  };

  return (
    <figure className={`rrf-painted-cover rrf-front-plate${running ? ' is-running' : ''}`} style={{ background: RR.cab }}>
      <button
        type="button"
        onClick={sound}
        aria-label={t('Play the engine')}
        title={t('Play the engine')}
        className="rrf-painting-button"
      >
        <picture>
          <source media="(min-width: 900px)" srcSet={ROADRUNNER_PAINTING_WIDE} />
          {/* The frame crops the painter's corner, exactly as the yard's own cover does. */}
          <img
            className="rrf-painting"
            src={ROADRUNNER_PAINTING}
            alt={t(ROADRUNNER_PAINTING_ALT)}
            width="800"
            height="1000"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </button>

      {/* Her own sidelights, lit for exactly as long as the recording turns. */}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity: running ? 1 : 0,
          transition: 'opacity 220ms ease-out',
          background: 'radial-gradient(120% 60% at 50% 82%, rgba(255,176,32,0.28), transparent 60%)',
        }}
      />

      {/* ── THE COACHBUILDER'S PLATE ────────────────────────────────────────── */}
      <figcaption
        style={{
          position: 'relative',
          marginTop: -1,
          padding: '11px 13px 12px',
          background: `linear-gradient(180deg, ${RR.paper}, ${RR.bone})`,
          borderTop: `1px solid ${RR.ink}`,
          borderBottom: `1px solid ${RR.hair}`,
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.7), inset 0 -2px 6px rgba(20,18,16,0.07)',
        }}
      >
        {[{ top: 6, left: 6 }, { top: 6, right: 6 }, { bottom: 6, left: 6 }, { bottom: 6, right: 6 }].map((corner, index) => (
          <span
            key={index}
            aria-hidden="true"
            style={{
              position: 'absolute',
              ...corner,
              width: 3,
              height: 3,
              borderRadius: '50%',
              background: 'rgba(20,18,16,0.42)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5)',
            }}
          />
        ))}

        <div style={{ display: 'flex', alignItems: 'baseline', gap: 9 }}>
          <span style={{ fontFamily: mono, fontSize: 8.5, letterSpacing: '0.24em', textTransform: 'uppercase', color: RR.muted }}>
            {t('the motor')}
          </span>
          <span style={{ flex: 1, height: 1, background: RR.hair }} />
          <span style={{ fontFamily: mono, fontSize: 8.5, letterSpacing: '0.2em', textTransform: 'uppercase', color: RR.birdEmber, fontWeight: 700 }}>
            {t('tap her to hear it')}
          </span>
        </div>

        <div style={{ fontFamily: condensed, fontSize: 25, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.05, marginTop: 5, color: RR.ink, textTransform: 'uppercase' }}>
          {t('16.4 litre V8')}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 0', marginTop: 8 }}>
          {[t('bobtail unit'), t('kept on this phone'), t('no account')].map((field, index) => (
            <span
              key={field}
              style={{
                fontFamily: mono,
                fontSize: 8.5,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: RR.ink,
                padding: index === 0 ? '0 9px 0 0' : '0 9px',
                borderLeft: index === 0 ? 'none' : `1px solid ${RR.hair}`,
              }}
            >
              {field}
            </span>
          ))}
        </div>

        {error ? <p role="alert" style={{ margin: '8px 0 0', fontFamily: condensed, fontSize: 12.5, color: RR.signRed }}>{error}</p> : null}
      </figcaption>
    </figure>
  );
}