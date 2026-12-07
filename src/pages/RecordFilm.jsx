import React, { useEffect, useState } from 'react';

import FilmSpine from '@/components/climate/film/FilmSpine';

// ── THE FILM ──────────────────────────────────────────────────────────────────
// Brian, 7 December, third time: "the film needs to be like nothing ever seen before…
// why x = x is important for all past or future… no fucking about, no holding back…
// the bastards need love as well."
//
// Three earlier cuts all failed the same way. The first was a brochure with a timer on it.
// The second counted records. The third read the record out — a crisis, a count, drawings, a
// headline, a seal. All three were about the platform. None of them was about the one thing
// the record is named after, and none of them could make anybody feel anything, because a
// film that argues for its own credibility has nothing to say to a person.
//
// So this cut has no numbers in it, no drawings, no headlines, no source lines, no logo card
// and no address until the last frame. It is one rule, said plainly, and it is said to
// everybody — the ones you love and the ones you would happily never see again. That second
// half is the whole point. A rule that only holds for people you like is not a rule; it is a
// preference, and it protects nobody, including you.
//
// The mark is not shown. It is MADE, one stroke per beat, behind the words, so that by the
// last line the thing the film is about has been built without ever being announced.
//
// Silent on purpose. There is no track pretending to be a score, and no "sound on" over a
// film with no sound in it. Dillon's music goes in TRACK_URL when it is ready.

const TRACK_URL = '';

const INK = '#0e0c0a';
const PAPER = '#f4efe6';
const DIM = '#7c7062';
const SIGNAL = '#e2602a';

const face = {
  fontFamily: 'var(--font-reading)',
  fontWeight: 500,
  letterSpacing: '-0.022em',
  color: '#f4efe6',
};

// Six beats, six strokes. Held long enough to be read and then sat with.
const BEATS = [
  { lines: ['One of one.'], ms: 4000 },
  { lines: ['Not one worth more.', 'Not one worth less.'], ms: 4900 },
  { lines: ['Easy to say', 'about the people you love.'], ms: 5000 },
  { lines: ['It only costs something', 'when you say it about', 'the ones who do not deserve it.'], ms: 6200 },
  { lines: ['Because the day one', 'life is disposable,', 'yours is too.'], ms: 5800 },
  { lines: ['That is the whole rule.', 'There is no second one.'], ms: 5200 },
];

const INK = '#0b0a09';
const PAPER = '#f4efe4';
const SIGNAL = '#e2602a';
const DIM = '#6f655c';

const face = {
  fontFamily: 'var(--font-reading), Georgia, serif',
  color: '#f4efe4',
  fontWeight: 600,
  letterSpacing: '-0.02em',
};

const mono = { fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' };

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
      style={{ background: '#0e0c0a' }}
    >
      {/* The rule, being made behind the words — one stroke for every beat. */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <FilmSpine revealed={last ? 6 : scene} signal={last} className="w-[165%] max-w-none" />
      </div>

      <div className="relative z-10 min-h-[100dvh] flex flex-col justify-center px-7 py-16">
        {last ? (
          <div key={`close-${run}`}>
            <p style={{ ...mono, fontSize: '9px', letterSpacing: '0.4em', color: DIM }}>
              THE RULE
            </p>
            <p
              className="mt-6"
              style={{ ...face, fontSize: 'clamp(30px, 9vw, 54px)', lineHeight: 1.06 }}
            >
              x = x
            </p>
            <p
              className="mt-7"
              style={{ ...face, fontWeight: 400, fontSize: 'clamp(15px, 4.4vw, 19px)', lineHeight: 1.6, color: '#b9ad9d' }}
            >
              No life is disposable. Not yours. Not theirs.
            </p>
            <p className="mt-12" style={{ ...mono, fontSize: '11px', letterSpacing: '0.16em', color: '#efe8f0' }}>
              uf51.love/x
            </p>
            <p className="mt-2" style={{ ...mono, fontSize: '9px', letterSpacing: '0.3em', color: DIM }}>
              TAP TO PLAY AGAIN
            </p>
          </div>
        ) : (
          <div key={`${run}-${scene}`} style={{ animation: 'beatCut 420ms ease-out both' }}>
            {BEATS[scene].lines.map((line, i) => (
              <p
                key={line}
                style={{
                  ...face,
                  fontSize: 'clamp(32px, 10.5vw, 62px)',
                  lineHeight: 1.04,
                  marginTop: i === 0 ? 0 : '0.06em',
                }}
              >
                {line}
              </p>
            </p>)}
          </div>
        ) : null}
      </div>

      <style>{`
        @keyframes filmCut { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
    </div>
  );
}

const BEATS = [
  { ms: 4200, lines: ['One', 'of one.'] },
  { ms: 4800, lines: ['Not one worth more.', 'Not one worth less.'] },
  { ms: 5000, lines: ['Easy to say', 'about the people you love.'] },
  { ms: 6400, lines: ['It only costs something', 'when it is said about', 'the ones who do not deserve it.'] },
  { ms: 5800, lines: ['Because the day', 'one life is disposable,', 'yours is too.'] },
  { ms: 5400, lines: ['That is the whole rule.', 'There is no second one.'] },
];

const DIM = '#7a7167';