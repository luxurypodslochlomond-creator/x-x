import React, { useEffect, useState } from 'react';

import { base44 } from '@/api/base44Client';
import FilmMark from '@/components/climate/film/FilmMark';

// ── THE FILM ──────────────────────────────────────────────────────────────────
// Brian, 7 December, watching the first cut: "it's terrible haha not coolasfuck activist."
// He was right, and the fault was structural, not cosmetic. The first cut was a brochure with
// a timer on it: centred type, a figure set in a nice font, three pictures politely in a row,
// a statement, a logo. Nothing on it could make anybody feel anything, because nothing on it
// was the work itself. A record read out loud is a slideshow.
//
// So this cut is built the other way round. It shows the record rather than describing it:
//
//   1. THE COUNT. One mark on the page per entry, struck one after another until the screen is
//      full. Not a number in a font — a number you can count with your eye. Nothing is argued;
//      the figure is the argument.
//   2. THE DRAWN. Drawings people actually made, full frame, never cropped, never captioned
//      with a slogan. The only words are the hand's name, because the drawing is the argument
//      and the name is the credit.
//   3. THE REPORTED. One thing the world actually reported, set so large it cannot be skimmed.
//   4. THE PROOF. The one promise no other climate record can make: the entry is fingerprinted
//      and the fingerprint is checked in the reader's own browser. Not ours.
//   6. THE MARK. Struck in red.
//
// The ground alternates ink, paper, ink, paper, ink, like a press running both sides of a sheet.
// Nothing is centred for no reason. No stock footage, no gradient, no logo animation, no music.
// Every figure is read from the record when the film opens, so it is never a year out of date.

const reading = { fontFamily: 'var(--font-reading)' };
const mono = { fontFamily: 'var(--font-mono, ui-monospace, monospace)' };

const INK = '#141210';
const PAPER = '#f4efe4';
const RED = '#d9481f';
const DIM = '#8a8379';

const SCENES = [
  { key: 'count', ms: 3800 },
  { key: 'drawn', ms: 4800 },
  { key: 'reported', ms: 4200 },
  { key: 'proof', ms: 4200 },
  { key: 'mark', ms: 4400 },
];

const MAX_DOTS = 150;
const COLS = 10;

const asList = (res) => (Array.isArray(res) ? res : res?.items || []);

export default function RecordFilm() {
  const [scene, setScene] = useState(0);
  const [run, setRun] = useState(0);
  const [data, setData] = useState({ entries: null, wall: null, drawings: [], wire: null });

  useEffect(() => {
    let alive = true;

    const load = async () => {
      try {
        const [entries, wall, drawingsRes, wireRes] = await Promise.all([
          base44.entities.ClimateSolution.count({ status: 'published' }),
          base44.entities.ClimateCartoon.count({ status: 'published' }),
          base44.entities.ClimateCartoon.filter({ status: 'published' }, { sort: '-created_date', limit: 12 }),
          base44.entities.ClimateNews.filter({ status: 'published' }, { sort: '-created_date', limit: 1 }),
        ]);
        if (!alive) return;
        const list = Array.isArray(drawingsRes) ? drawingsRes : drawingsRes?.items || [];
        const wire = (Array.isArray(wireRes) ? wireRes : wireRes?.items || [])[0] || null;
        setData({ entries, wall, drawings: list.filter((d) => d.image_url).slice(0, 3), wire });
      } catch {
        // The film plays without a figure rather than printing one it does not have.
      }
    };

    load();
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setScene((s) => (s + 1 < SCENES.length ? s + 1 : s));
    }, SCENES[scene].ms);
    return () => clearTimeout(timer);
  }, [scene, run]);

  const current = SCENES[scene].key;
  const replay = () => { setScene(0); setRun((r) => r + 1); };
  const dark = current !== 'drawn' && current !== 'proof';
  const dots = data.entries !== null ? Math.min(data.entries, 150) : 0;

  return (
    <div
      onClick={scene === SCENES.length - 1 ? replay : undefined}
      className="relative min-h-[100dvh] w-full overflow-hidden"
      style={{ background: dark ? INK : PAPER, color: dark ? PAPER : INK, transition: 'background 120ms linear' }}
    >
      <style>{`
        @keyframes dotIn { from { opacity: 0; transform: scale(0.25); } to { opacity: 1; transform: scale(1); } }
        @keyframes filmIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes cutA { 0%, 32% { opacity: 1; } 33%, 100% { opacity: 0; } }
        @keyframes cutB { 0%, 33% { opacity: 0; } 34%, 65% { opacity: 1; } 66%, 100% { opacity: 0; } }
        @keyframes cutC { 0%, 66% { opacity: 0; } 67%, 100% { opacity: 1; } }
        .film-dot { animation: dotIn 220ms cubic-bezier(0.22, 0.61, 0.36, 1) both; }
        .film-fade { animation: filmIn 700ms ease-out both; }
        .cut-a { animation: cutA 4800ms steps(1, end) both; }
        .cut-b { animation: cutB 4800ms steps(1, end) both; }
        .cut-c { animation: cutC 4800ms steps(1, end) both; }
      `}</style>

      <div key={`${run}-${scene}`} className="absolute inset-0 flex flex-col items-center justify-center px-6">

        {current === 'count' && (
          <>
            <div
              className="grid w-[82%] max-w-[320px]"
              style={{ gridTemplateColumns: 'repeat(10, 1fr)', gap: '7px' }}
            >
              {Array.from({ length: dots }).map((_, i) => (
                <span
                  key={i}
                  className="film-dot block w-full"
                  style={{ aspectRatio: '1 / 1', background: PAPER, animationDelay: `${i * 18}ms` }}
                />
              ))}
            </div>
            <p className="mt-7" style={{ ...mono, fontSize: '10px', letterSpacing: '0.34em', color: DIM }}>
              {data.entries !== null ? `${data.entries} ENTRIES` : 'THE RECORD'}
            </p>
            <p className="mt-2" style={{ ...reading, fontSize: '16px', color: PAPER }}>
              One mark each. Every one sourced.
            </p>
          </>
        )}

        {current === 'drawn' && (
          <div className="absolute inset-0" style={{ background: PAPER }}>
            {data.drawings.length > 0 ? (
              data.drawings.map((d, i) => (
                <div
                  key={d.id}
                  className={`absolute inset-0 flex items-center justify-center px-4 ${['cut-a', 'cut-b', 'cut-c'][i]}`}
                >
                  <img
                    src={d.image_url}
                    alt={d.title || d.artist_name || 'A drawing from the wall'}
                    className="max-h-[78vh] max-w-full object-contain"
                    style={{ border: `1px solid ${INK}` }}
                  />
                  <p
                    className="absolute bottom-8 left-6 right-6"
                    style={{ ...mono, fontSize: '10px', letterSpacing: '0.24em', color: INK }}
                  >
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
          <div className="film-fade w-full">
            <p style={{ ...mono, fontSize: '9.5px', letterSpacing: '0.34em', color: RED }}>REPORTED</p>
            <p
              className="mt-5"
              style={{ ...reading, fontSize: 'clamp(27px, 8.4vw, 42px)', lineHeight: 1.06, fontWeight: 700, color: PAPER, letterSpacing: '-0.01em' }}
            >
              {data.wire?.headline || 'What changed, who says so, and the link that proves it.'}
            </p>
            {data.wire?.source_name && (
              <p className="mt-6" style={{ ...mono, fontSize: '10px', letterSpacing: '0.14em', color: DIM }}>
                {data.wire.source_name.toUpperCase()}
              </p>
            )}
          </div>
        )}

        {current === 'proof' && (
          <div className="film-fade w-full">
            <p style={{ ...reading, fontSize: 'clamp(27px, 8.2vw, 40px)', lineHeight: 1.08, fontWeight: 700 }}>
              Nobody can quietly change it.
            </p>
            <div className="mt-6" style={{ width: '44px', height: '3px', background: RED }} />
            <p className="mt-6" style={{ ...reading, fontSize: '17px', lineHeight: 1.6, color: '#2b2622' }}>
              Every entry is fingerprinted, and the check runs in your browser. Not ours.
            </p>
          </div>
        )}

        {current === 'mark' && (
          <div className="w-full">
            <FilmMark color={RED} className="mx-auto w-[80%] max-w-[300px]" />
            <p className="mt-7" style={{ ...mono, fontSize: '10px', letterSpacing: '0.34em', color: DIM }}>
              NOTHING ABOVE ITSELF
            </p>
            <p className="mt-9" style={{ ...mono, fontSize: '13px', letterSpacing: '0.1em', fontWeight: 700, color: PAPER }}>
              uf51.love/card
            </p>
          </div>
        )}
      </div>
    </div>
  );
}