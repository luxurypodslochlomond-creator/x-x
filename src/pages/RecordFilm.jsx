import React, { useEffect, useState } from 'react';

import { base44 } from '@/api/base44Client';

// ── THE FILM ──────────────────────────────────────────────────────────────────
// Brian, 7 December, after the call: "they've asked us for a teaser video of the platform
// but impact, coolasfuck visually… and can spread like fuck for all right reasons."
//
// So this is not a stock montage and not a generated animation of a planet. It is the
// record itself, cut to a clock: the mark, what it is, how many entries there really are,
// three drawings people actually made, one thing the world actually reported, the one
// promise nobody else can make (the fingerprint checked in the reader's own browser), and
// the address.
//
// Everything on screen is read live from the record when the film opens, so it is never a
// year out of date and never a number somebody typed into a video. If the reads fail, the
// film still plays: it simply does not print a figure it does not have.
//
// It is sized for a phone at 9:16 and runs itself in about twenty-five seconds, so a screen
// recording of it is the finished teaser. No controls on the film, because a control in the
// corner of a screen recording is the one thing that makes it look like a website.

const reading = { fontFamily: 'var(--font-reading)' };
const display = { fontFamily: 'var(--font-display)' };
const mono = { fontFamily: 'var(--font-mono, ui-monospace, monospace)' };

const INK = '#1a1612';
const MUTED = '#6b6258';
const RED = '#b3261e';

const SCENES = [
  { key: 'open', ms: 2400 },
  { key: 'line', ms: 3800 },
  { key: 'count', ms: 3800 },
  { key: 'wall', ms: 4200 },
  { key: 'wire', ms: 4000 },
  { key: 'seal', ms: 4000 },
  { key: 'mark', ms: 2800 },
  { key: 'end', ms: 4600 },
];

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
        setData({
          entries,
          wall,
          drawings: asList(drawingsRes).filter((d) => d.image_url).slice(0, 3),
          wire: asList(wireRes)[0] || null,
        });
      } catch {
        // The film plays without numbers rather than showing a figure it does not have.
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

  return (
    <div
      onClick={scene === SCENES.length - 1 ? replay : undefined}
      className="relative min-h-[100dvh] w-full overflow-hidden"
      style={{ background: '#f4efe4', color: INK }}
    >
      <style>{`
        @keyframes filmIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes filmWide { from { opacity: 0; transform: scale(1.04); } to { opacity: 1; transform: scale(1); } }
        .film-scene { animation: filmIn 900ms cubic-bezier(0.22,0.61,0.36,1) both; }
        .film-wide { animation: filmWide 1400ms cubic-bezier(0.22,0.61,0.36,1) both; }
      `}</style>

      <div key={`${run}-${scene}`} className="absolute inset-0 flex flex-col items-center justify-center px-7 text-center">

        {current === 'open' && (
          <div className="film-scene">
            <p style={{ ...mono, fontSize: '11px', letterSpacing: '0.42em', color: MUTED }}>THE RECORD</p>
            <div className="mt-5" style={{ width: '1px', height: '34px', background: RED, margin: '0 auto' }} />
          </div>
        )}

        {current === 'line' && (
          <div className="film-scene">
            <h1 style={{ ...display, fontSize: 'clamp(34px, 10vw, 54px)', lineHeight: 1.08, fontWeight: 700, letterSpacing: '-0.01em' }}>
              The climate is<br />being recorded.
            </h1>
            <p className="mt-6" style={{ ...reading, fontSize: '17px', lineHeight: 1.6, color: '#2b2622' }}>
              Not debated. Recorded.
            </p>
          </div>
        )}

        {current === 'count' && (
          <div className="film-scene">
            {data.entries !== null && (
              <p style={{ ...display, fontSize: 'clamp(64px, 22vw, 104px)', lineHeight: 1, fontWeight: 700, letterSpacing: '-0.03em' }}>
                {data.entries}
              </p>
            )}
            <p className="mt-4" style={{ ...mono, fontSize: '10.5px', lineHeight: 1.9, letterSpacing: '0.24em', color: MUTED }}>
              ENTRIES ON THE RECORD
            </p>
            <p className="mt-3" style={{ ...reading, fontSize: '16px', lineHeight: 1.6, color: '#2b2622' }}>
              Each one dated. Sourced. Signed.
            </p>
          </div>
        )}

        {current === 'wall' && (
          <div className="film-wide w-full">
            <div className="flex items-center justify-center gap-2">
              {data.drawings.length > 0 ? (
                data.drawings.map((d) => (
                  <div key={d.id} className="overflow-hidden" style={{ flex: '1 1 0', maxWidth: '30%', border: `1px solid ${INK}` }}>
                    <img src={d.image_url} alt={d.title || d.artist_name || 'A drawing from the wall'} className="w-full h-auto block" loading="eager" />
                  </div>
                ))
              ) : (
                <div style={{ width: '100%', aspectRatio: '4 / 3', border: `1px solid ${INK}` }} />
              )}
            </div>
            <p className="mt-5" style={{ ...mono, fontSize: '10.5px', letterSpacing: '0.24em', color: MUTED }}>
              {data.wall !== null ? `${data.wall} DRAWINGS` : 'FROM THE WALL'}
            </p>
            <p className="mt-2" style={{ ...reading, fontSize: '16px', color: '#2b2622' }}>
              Drawn by people who wanted it seen.
            </p>
          </div>
        )}

        {current === 'wire' && (
          <div className="film-scene w-full">
            <p style={{ ...mono, fontSize: '10px', letterSpacing: '0.32em', color: RED }}>ON THE WIRE</p>
            <p className="mt-4" style={{ ...reading, fontSize: 'clamp(20px, 5.4vw, 26px)', lineHeight: 1.35, fontWeight: 600 }}>
              {data.wire?.headline || 'What changed, who says so, and the link that proves it.'}
            </p>
            {data.wire?.source_name && (
              <p className="mt-4" style={{ ...mono, fontSize: '10px', letterSpacing: '0.16em', color: MUTED }}>
                {data.wire.source_name.toUpperCase()}
              </p>
            )}
          </div>
        )}

        {current === 'seal' && (
          <div className="film-scene">
            <p style={{ ...reading, fontSize: 'clamp(23px, 6.4vw, 30px)', lineHeight: 1.32, fontWeight: 600 }}>
              Every entry is fingerprinted.
            </p>
            <p className="mt-5" style={{ ...reading, fontSize: '17px', lineHeight: 1.6, color: '#2b2622' }}>
              And the check runs in your browser.
            </p>
            <p className="mt-2" style={{ ...reading, fontSize: '17px', lineHeight: 1.6, color: '#2b2622' }}>
              Not ours.
            </p>
          </div>
        )}

        {current === 'mark' && (
          <div className="film-scene">
            <p style={{ ...display, fontSize: 'clamp(58px, 17vw, 92px)', lineHeight: 1, fontWeight: 700, color: RED, letterSpacing: '0.02em' }}>
              x = x
            </p>
            <p className="mt-5" style={{ ...mono, fontSize: '10.5px', letterSpacing: '0.3em', color: MUTED }}>
              NOTHING ABOVE ITSELF
            </p>
          </div>
        )}

        {current === 'end' && (
          <div className="film-scene">
            <p style={{ ...display, fontSize: 'clamp(26px, 7vw, 34px)', lineHeight: 1.15, fontWeight: 700 }}>
              For all of us.<br />And the planet.
            </p>
            <div className="mt-8" style={{ width: '40px', height: '2px', background: INK, margin: '0 auto' }} />
            <p className="mt-8" style={{ ...mono, fontSize: '13px', letterSpacing: '0.1em', fontWeight: 700 }}>
              uf51.love/card
            </p>
            <p className="mt-3" style={{ ...mono, fontSize: '10px', letterSpacing: '0.26em', color: MUTED }}>
              PASS IT ON
            </p>
          </div>
        )}
      </div>
    </div>
  );
}