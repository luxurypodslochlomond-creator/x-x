import React, { useEffect, useState } from 'react';
import EngineDrawing from '@/components/roadrunner/front/EngineDrawing';
import MotorDrawing from '@/components/roadrunner/front/MotorDrawing';
import LineDrawing from '@/components/roadrunner/front/LineDrawing';
import useV8Audio from '@/hooks/useV8Audio';
import useNarrow from '@/components/roadrunner/useNarrow';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE PLATE, REBUILT AS A MACHINED FACE ───────────────────────────────────
// Brian, 29 December: "front door why feel like old asfuck and not coolasfuck… engineering
// needs visually coolasfuck."
//
// He was reading the truth off the page. The last plate was a coachbuilder's brass on cream
// paper: hairlines, rivets, small engraved capitals. That is the language of a heritage
// sign, and a heritage sign is exactly what "old" feels like — it says the machine is
// behind glass in a museum. A man's lorry is not in a museum.
//
// So the plate is now the material the engine is actually made of: graphite, a machined
// edge, and light. The engine is cut open at full width, the number is set at the size a
// number should be set when it is the whole point, and the amber is spent only where the
// engine is hot. Everything else is line.
//
// ── WHAT HAS NOT CHANGED, ON PURPOSE ────────────────────────────────────────
// It still only says what is true: the engine, the form, and where the book lives. It does
// not claim a horsepower figure, a torque figure, or a maker's badge, because those are
// claims and this is a book about a man's own records. And it still makes the noise it
// makes when you tap it, because the one thing a picture of a 16-litre V8 can honestly
// offer is the sound.
export default function FrontPlate() {
  const { t } = useRoadrunnerLanguage();
  const narrow = useNarrow(760);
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

  const facts = [t('90° V8'), t('bobtail unit'), t('kept on this phone'), t('no account')];

  return (
    <figure style={{ margin: 0, position: 'relative', overflow: 'hidden', background: RR.cab, borderTop: '1px solid rgba(255,255,255,0.10)', borderBottom: '1px solid rgba(0,0,0,0.55)' }}>
      {/* the heat behind the casting, lit for exactly as long as she is turning */}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: 'radial-gradient(64% 52% at 40% 50%, rgba(255,176,32,0.22), transparent 70%)',
          opacity: running ? 1 : 0.4,
          transition: 'opacity 260ms ease-out',
        }}
      />

      <div style={{ position: 'relative', maxWidth: 1180, margin: '0 auto', padding: narrow ? '16px 16px 20px' : '26px 34px 28px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
          <span style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.26em', textTransform: 'uppercase', color: RR.faint }}>
            {t('the engine')}
          </span>
          <span style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.18)' }} />
          <span style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.2em', textTransform: 'uppercase', color: RR.amber, fontWeight: 700 }}>
            {t('tap her to hear it')}
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: narrow ? 4 : 26, marginTop: narrow ? 4 : 0 }}>
          <button
            type="button"
            onClick={sound}
            aria-label={t('Play the engine')}
            title={t('Play the engine')}
            style={{ flex: '1 1 460px', minWidth: 0, padding: 0, border: 0, background: 'none', cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}
          >
            <EngineDrawing running={running} />
          </button>

          <div style={{ flex: '0 1 300px', minWidth: 210 }}>
            <div
              style={{
                fontFamily: condensed,
                fontSize: narrow ? 92 : 'clamp(84px, 8.6vw, 140px)',
                fontWeight: 800,
                letterSpacing: '-0.045em',
                lineHeight: 0.8,
                color: RR.bone,
              }}
            >
              16.4
            </div>
            <div style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.32em', textTransform: 'uppercase', color: RR.amber, marginTop: 14 }}>
              {t('litre V8')}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px 0', marginTop: 18 }}>
              {facts.map((fact, index) => (
                <span
                  key={fact}
                  style={{
                    fontFamily: mono,
                    fontSize: 9,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: RR.dim,
                    padding: index === 0 ? '0 10px 0 0' : '0 10px',
                    borderLeft: index === 0 ? 'none' : '1px solid rgba(255,255,255,0.16)',
                  }}
                >
                  {fact}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── THE TWO DRAWINGS THAT ALREADY EXISTED, ON THE MATERIAL THEY BELONG ON ──
            The unit and the line her work runs on were drawn last turn and they are right;
            they were only standing on the wrong ground. Same weight of line, same hand, and
            now the graphite makes the line read as a drawing rather than as a printout. */}
        <div
          style={{
            marginTop: narrow ? 4 : 14,
            paddingTop: 14,
            borderTop: '1px solid rgba(255,255,255,0.14)',
            display: 'grid',
            gridTemplateColumns: narrow ? 'minmax(0, 1fr)' : 'minmax(0, 1.55fr) minmax(0, 1fr)',
            gap: narrow ? 12 : 22,
            alignItems: 'center',
          }}
        >
          <div style={{ minWidth: 0 }}>
            <MotorDrawing />
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10, marginTop: 6, paddingTop: 6, borderTop: '1px solid rgba(255,255,255,0.10)' }}>
              <span style={{ fontFamily: mono, fontSize: 8.5, letterSpacing: '0.18em', textTransform: 'uppercase', color: RR.faint }}>{t('the unit it pulls')}</span>
              <span style={{ fontFamily: mono, fontSize: 8.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: RR.dim }}>{t('drawn, not photographed')}</span>
            </div>
          </div>

          <div style={{ minWidth: 0 }}>
            <LineDrawing />
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10, marginTop: 6, paddingTop: 6, borderTop: '1px solid rgba(255,255,255,0.10)' }}>
              <span style={{ fontFamily: mono, fontSize: 8.5, letterSpacing: '0.18em', textTransform: 'uppercase', color: RR.faint }}>{t('the work')}</span>
              <span style={{ fontFamily: mono, fontSize: 8.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: RR.dim }}>{t('one job, to paid')}</span>
            </div>
          </div>
        </div>

        {error ? (
          <p role="alert" style={{ margin: '10px 0 0', fontFamily: condensed, fontSize: 13, color: RR.signRed }}>
            {error}
          </p>
        ) : null}
      </div>
    </figure>
  );
}