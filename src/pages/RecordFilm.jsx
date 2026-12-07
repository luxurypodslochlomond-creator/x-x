import React, { useEffect, useRef, useState } from 'react';

import { base44 } from '@/api/base44Client';
import FilmMark from '@/components/climate/film/FilmMark';

// ── THE FILM ──────────────────────────────────────────────────────────────────
// Brian, 7 December: "it's for the climate record bro, together we can change, and x = x, and
// solutions and actions — not just numbers, fuck that, needs to be felt deep down inside bro."
//
// He is right, and the second cut was still wrong for the same reason the first one was: it
// argued. A count is proof, but a count is not a feeling. Nobody has ever been moved by a
// total. So the film now opens on the thing itself — one real crisis, in the record's own words,
// with the figure the record actually prints and the body that says so. No slogan above it. The
// count comes second, as scale rather than as a boast. Then the drawings, because a drawing is the
// one thing on this record that cannot be argued with.
//
// It also now has a beginning instead of autoplaying: the mark on ink, and TAP. That is not a
// button for its own sake — a browser will not play a sound without a person touching the screen
// first, and a film about the climate with no sound in it is a slide show. Tapping starts the
// record and the film together.
//
// Dillon's record goes in TRACK_URL below. Left empty the film runs silent rather than pretending.

const TRACK_URL = '';

const reading = { fontFamily: 'var(--font-reading)' };
const mono = { fontFamily: 'var(--font-mono, ui-monospace, monospace)' };

const INK = '#141210';
const PAPER = '#f4efe4';
const RED = '#e2602a';
const DIM = '#8a8375';

const SCENES = [
  { key: 'cost', ms: 4400 },
  { key: 'count', ms: 3200 },
  { key: 'drawn', ms: 4800 },
  { key: 'reported', ms: 3800 },
  { key: 'proof', ms: 4000 },
  { key: 'close', ms: 4600 },
];

const DARK = ['cost', 'count', 'reported', 'close'];
const MAX_DOTS = 150;

export default function RecordFilm() {
  const [started, setStarted] = useState(false);
  const [scene, setScene] = useState(0);
  const [run, setRun] = useState(0);
  const [data, setData] = useState({ entries: null, wall: null, crisis: null, drawings: [], wire: null });
  const audio = useRef(null);

  useEffect(() => {
    let alive = true;

    const load = async () => {
      try {
        const [entries, wall, crisesRes, drawingsRes, wireRes] = await Promise.all([
          base44.entities.ClimateSolution.count({ status: 'published' }),
          base44.entities.ClimateCartoon.count({ status: 'published' }),
          base44.entities.ClimateSolution.filter({ entry_type: 'climate_crisis', status: 'published' }, { sort: '-created_date', limit: 8 }),
          base44.entities.ClimateCartoon.filter({ status: 'published' }, { sort: '-created_date', limit: 12 }),
          base44.entities.ClimateNews.filter({ status: 'published' }, { sort: '-created_date', limit: 1 }),
        ]);
        if (!alive) return;
        const crises = Array.isArray(crisesRes) ? crisesRes : crisesRes?.items || [];
        const list = Array.isArray(drawingsRes) ? drawingsRes : drawingsRes?.items || [];
        const wire = (Array.isArray(wireRes) ? wireRes : wireRes?.items || [])[0] || null;
        setData({
          entries,
          wall,
          crisis: crises.find((c) => c.figure_value && c.headline) || crises.find((c) => c.headline) || null,
          drawings: list.filter((d) => d.image_url).slice(0, 3),
          wire,
        });
      } catch {
        // The film plays without a figure rather than printing one it does not have.
      }
    };

    load();
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (!started) return;
    const timer = setTimeout(() => {
      setScene((s) => (s + 1 < SCENES.length ? s + 1 : s));
    }, SCENES[scene].ms);
    return () => clearTimeout(timer);
  }, [scene, run, started]);

  const begin = () => {
    if (started) return;
    setStarted(true);
    if (audio.current && TRACK_URL) audio.current.play().catch(() => {});
  };

  const replay = () => {
    setScene(0);
    setRun((r) => r + 1);
    if (audio.current && TRACK_URL) {
      audio.current.currentTime = 0;
      audio.current.play().catch(() => {});
    }
  };

  const current = SCENES[scene].key;
  const dark = DARK.includes(current);
  const dots = data.entries !== null ? Math.min(data.entries, MAX_DOTS) : 0;

  return (
    <div
      onClick={!started ? begin : scene === SCENES.length - 1 ? replay : undefined}
      className="relative min-h-[100dvh] w-full overflow-hidden"
      style={{ background: dark || !started ? INK : PAPER, color: dark || !started ? PAPER : INK, transition: 'background 140ms linear' }}
    >
      {TRACK_URL && <audio ref={audio} src={TRACK_URL} preload="auto" />}

      <style>{`
        @keyframes dotIn { from { opacity: 0; transform: scale(0.25); } to { opacity: 1; transform: scale(1); } }
        @keyframes filmIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes riseIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes cutA { 0%, 32% { opacity: 1; } 33%, 100% { opacity: 0; } }
        @keyframes cutB { 0%, 33% { opacity: 0; } 34%, 65% { opacity: 1; } 66%, 100% { opacity: 0; } }
        @keyframes cutC { 0%, 66% { opacity: 0; } 67%, 100% { opacity: 1; } }
        .film-dot { animation: dotIn 220ms cubic-bezier(0.22, 0.61, 0.36, 1) both; }
        .film-rise { animation: riseIn 800ms cubic-bezier(0.22, 0.61, 0.36, 1) both; }
        .cut-a { animation: cutA 4800ms steps(1, end) both; }
        .cut-b { animation: cutB 4800ms steps(1, end) both; }
        .cut-c { animation: cutC 4800ms steps(1, end) both; }
      `}</style>

      {!started ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center px-8">
          <FilmMark color={RED} className="w-[64%] max-w-[240px]" />
          <p className="mt-9" style={{ ...mono, fontSize: '10px', letterSpacing: '0.42em', color: DIM }}>
            TAP · SOUND ON
          </p>
        </div>
      ) : (
        <div key={`${run}-${scene}`} className="absolute inset-0 flex flex-col items-center justify-center px-6">

          {current === 'cost' && (
            <div className="film-rise w-full">
              {data.crisis ? (
                <>
                  <p style={{ ...mono, fontSize: '9.5px', letterSpacing: '0.34em', color: RED }}>HAPPENING NOW</p>
                  <p
                    className="mt-5"
                    style={{ ...reading, fontSize: 'clamp(26px, 8vw, 40px)', lineHeight: 1.08, fontWeight: 700, letterSpacing: '-0.01em', color: PAPER }}
                  >
                    {data.crisis.headline}
                  </p>
                  {data.crisis.figure_value && (
                    <div className="mt-7">
                      <p style={{ ...reading, fontSize: '34px', lineHeight: 1, fontWeight: 700, color: PAPER }}>
                        {data.crisis.figure_value}
                      </p>
                      {data.crisis.figure_label && (
                        <p className="mt-2" style={{ ...mono, fontSize: '10px', lineHeight: 1.7, letterSpacing: '0.12em', color: DIM }}>
                          {data.crisis.figure_label.toUpperCase()}
                        </p>
                      )}
                    </div>
                  )}
                  {data.crisis.source_name && (
                    <p className="mt-6" style={{ ...mono, fontSize: '9.5px', letterSpacing: '0.14em', color: DIM }}>
                      {data.crisis.source_name.toUpperCase()}
                    </p>
                  )}
                </>
              ) : (
                <p style={{ ...reading, fontSize: 'clamp(26px, 8vw, 40px)', lineHeight: 1.1, fontWeight: 700, color: PAPER }}>
                  We know something is wrong. This is where we write it down.
                </p>
              )}
            </div>
          )}

          {current === 'count' && (
            <>
              <div className="grid w-[82%] max-w-[320px]" style={{ gridTemplateColumns: 'repeat(10, 1fr)', gap: '7px' }}>
                {Array.from({ length: dots }).map((_, i) => (
                  <span
                    key={i}
                    className="film-dot block w-full"
                    style={{ aspectRatio: '1 / 1', background: PAPER, animationDelay: `${i * 16}ms` }}
                  />
                ))}
              </div>
              <p className="mt-7" style={{ ...mono, fontSize: '10px', letterSpacing: '0.34em', color: DIM }}>
                {data.entries !== null ? `${data.entries} ON THE RECORD` : 'ON THE RECORD'}
              </p>
              <p className="mt-2" style={{ ...reading, fontSize: '16px', color: PAPER }}>
                Each one dated. Sourced. Signed.
              </p>
            </>
          )}

          {current === 'drawn' && (
            <div className="absolute inset-0" style={{ background: PAPER }}>
              {data.drawings.length > 0 ? (
                data.drawings.map((d, i) => (
                  <div key={d.id} className={`absolute inset-0 flex items-center justify-center px-4 ${['cut-a', 'cut-b', 'cut-c'][i]}`}>
                    <img
                      src={d.image_url}
                      alt={d.title || d.artist_name || 'A drawing from the wall'}
                      className="max-h-[76vh] max-w-full object-contain"
                      style={{ border: `1px solid ${INK}` }}
                    />
                    <p className="absolute bottom-8 left-6 right-6" style={{ ...mono, fontSize: '10px', letterSpacing: '0.24em', color: INK }}>
                      {(d.artist_name || 'A HAND ON THE WALL').toUpperCase()}
                    </p>
                  </div>
                ))
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <p style={{ ...mono, fontSize: '11px', letterSpacing: '0.3em', color: INK }}>
                    {data.wall !== null ? `${data.wall} DRAWINGS` : 'THE WALL'}
                  </p>
                </div>
              )}
            </div>
          )}

          {current === 'reported' && (
            <div className="film-rise w-full">
              <p style={{ ...mono, fontSize: '9.5px', letterSpacing: '0.34em', color: RED }}>REPORTED</p>
              <p
                className="mt-5"
                style={{ ...reading, fontSize: 'clamp(26px, 8.2vw, 40px)', lineHeight: 1.06, fontWeight: 700, color: PAPER, letterSpacing: '-0.01em' }}
              >
                {data.wire?.headline || 'What changed, who says so, and the link that proves it.'}
              </p>
              {data.wire?.source_name && (
                <p className="mt-6" style={{ ...mono, fontSize: '9.5px', letterSpacing: '0.14em', color: DIM }}>
                  {data.wire.source_name.toUpperCase()}
                </p>
              )}
            </div>
          )}

          {current === 'proof' && (
            <div className="film-rise w-full">
              <p style={{ ...reading, fontSize: 'clamp(26px, 8.2vw, 40px)', lineHeight: 1.08, fontWeight: 700 }}>
                Nobody can quietly change it.
              </p>
              <div className="mt-6" style={{ width: '44px', height: '3px', background: RED }} />
              <p className="mt-6" style={{ ...reading, fontSize: '17px', lineHeight: 1.6, color: '#2b2622' }}>
                Every entry is fingerprinted, and the check runs in your browser. Not ours.
              </p>
            </div>
          )}

          {current === 'close' && (
            <div className="film-rise w-full">
              <p style={{ ...reading, fontSize: 'clamp(27px, 8.4vw, 40px)', lineHeight: 1.1, fontWeight: 700, color: PAPER }}>
                Together we change the climate.
              </p>
              <FilmMark color={RED} className="mt-9 w-[46%] max-w-[190px]" />
              <p className="mt-8" style={{ ...mono, fontSize: '12.5px', letterSpacing: '0.1em', fontWeight: 700, color: PAPER }}>
                uf51.love/card
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}