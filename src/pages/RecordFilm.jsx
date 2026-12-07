import React, { useEffect, useState } from 'react';

import FilmSpine from '@/components/climate/film/FilmSpine';

// ── THE FILM ──────────────────────────────────────────────────────────────────
// Brian, 7 December, third time: "the film needs to be like nothing ever seen before…
// why x = x is important for all past or future… no fucking about, no holding back…
// the bastards need love as well."
//
// Three earlier cuts failed the same way. The first was a brochure with a timer on it. The
// second counted records. The third read the record out — a crisis, a count, drawings, a
// headline, a seal. All three were about the platform. None of them was about the one thing
// the record is named after, and none of them could make anybody feel anything, because a
// film arguing for its own credibility has nothing to say to a person.
//
// So this cut has no numbers in it, no drawings, no headlines, no source lines, no logo card
// and no address until the last frame. It is one rule, said plainly, and said to everybody —
// the ones you love, and the ones you would happily never see again. That second half is the
// whole point. A rule that only holds for people you like is not a rule, it is a preference,
// and it protects nobody. Least of all you.
//
// The mark is not shown. It is MADE, one stroke per beat, behind the words, so by the last
// line the thing the film is about has been built without ever being announced.
//
// Silent on purpose. No track pretending to be a score, and no "sound on" over a film with no
// sound in it. Dillon's music goes in TRACK_URL when it is ready.

const TRACK_URL = '';

const INK = '#0b0a09';
const PAPER = '#f4efe4';
const DIM = '#6f655c';

const face = {
  fontFamily: 'var(--font-reading), Georgia, serif',
  color: PAPER,
  fontWeight: 600,
  letterSpacing: '-0.02em',
};

const mono = { fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' };

// Six beats, six strokes. Each held long enough to be read, and then sat with.
const BEATS = [
  { ms: 4200, lines: ['One', 'of one.'] },
  { ms: 4800, lines: ['Not one worth more.', 'Not one worth less.'] },
  { ms: 5000, lines: ['Easy to say', 'about the people you love.'] },
  { ms: 6400, lines: ['It only costs something', 'when it is said about', 'the ones who do not deserve it.'] },
  { ms: 5800, lines: ['Because the day', 'one life is disposable,', 'yours is too.'] },
  { ms: 5400, lines: ['That is the whole rule.', 'There is no second one.'] },
];

export default function RecordFilm() {
  const [scene, setScene] = useState(0);
  const [run, setRun] = useState(0);
  const last = scene === BEATS.length;

  useEffect(() => {
    if (last) return;
    const timer = setTimeout(() => setScene((s) => s + 1), BEATS[scene].ms);
    return () => clearTimeout(timer);
  }, [scene, run, last]);

  const next = () => {
    if (last) {
      setScene(0);
      setRun((r) => r + 1);
      return;
    }
    setScene((s) => s + 1);
  };

  return (
    <div
      onClick={next}
      className="relative min-h-[100dvh] w-full overflow-hidden select-none"
      style={{ background: INK }}
    >
      {TRACK_URL ? <audio src={TRACK_URL} autoPlay loop preload="auto" /> : null}

      {/* The rule, being made behind the words — one stroke for every beat. */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <FilmSpine revealed={last ? 6 : scene + 1} signal={last} className="w-[165%] max-w-none" />
      </div>

      <div className="relative z-10 min-h-[100dvh] flex flex-col justify-center px-7 py-16">
        {last ? (
          <div key={`close-${run}`} style={{ animation: 'filmCut 700ms ease-out both' }}>
            <p style={{ ...face, fontSize: 'clamp(34px, 11vw, 64px)', lineHeight: 1, color: '#e2602a' }}>
              x = x
            </p>
            <p
              className="mt-8"
              style={{ ...face, fontWeight: 400, fontSize: 'clamp(16px, 4.6vw, 20px)', lineHeight: 1.6, color: '#c3b6a6' }}
            >
              No life is disposable.
              <br />
              Not yours. Not theirs.
            </p>
            <p className="mt-14" style={{ ...mono, fontSize: '11px', letterSpacing: '0.18em', color: PAPER }}>
              uf51.love/x=x
            </p>
            <p className="mt-2" style={{ ...mono, fontSize: '9px', letterSpacing: '0.32em', color: DIM }}>
              TAP TO PLAY AGAIN
            </p>
          </div>
        ) : (
          <div key={`${run}-${scene}`} style={{ animation: 'filmCut 420ms ease-out both' }}>
            {BEATS[scene].lines.map((line, i) => (
              <p
                key={line}
                style={{
                  ...face,
                  fontSize: 'clamp(32px, 10.5vw, 62px)',
                  lineHeight: 1.04,
                  marginTop: i === 0 ? 0 : '0.05em',
                }}
              >
                {line}
              </p>
            ))}
          </div>
        )}
      </div>

      <style>{`@keyframes filmCut { from { opacity: 0; } to { opacity: 1; } }`}</style>
    </div>
  );
}