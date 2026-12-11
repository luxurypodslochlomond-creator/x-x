import React, { useEffect, useState } from 'react';
import FilmSpine from '@/components/climate/film/FilmSpine';
import FilmMark from '@/components/climate/film/FilmMark';
import { RECORD_COVER_MOBILE } from '@/components/climate/categoryImages';
import { recordAddress } from '@/components/climate/recordAddress';
import '@/components/climate/film/film-reel.css';

// ── THE FILM, CUT AGAIN — 11 DECEMBER ─────────────────────────────────────────
// Brian: "video is old not activist coolasfuck bro planet needs us bro could use our record
// pairing and coolasfuck statements of x=x and the commons… no holding back here so Harvard
// etc get the message."
//
// The last cut was one rule and nothing else: beautiful, quiet, and about people being equal.
// It never once said the planet was burning, and it never said what the record is for. A film
// about dignity that leaves out the emergency is a poster for a nicer world, not a call.
//
// This cut keeps the painting behind every line — the record's own pairing, ink and paper and
// one yellow, no second picture — and it says the whole thing in the record's order: what is
// happening, what we did about it, who we are, what we promise, and the one line that answers
// a sceptic at Harvard better than any claim could: do not believe us, check us.
//
// No logo card. No count of readers. No adjective doing work a fact could do. Silent on
// purpose; TRACK_URL is where Dillon's music goes when it is ready. Tap anywhere to move on.
const TRACK_URL = '';

const BEATS = [
  { ms: 3000, lines: ['They told us', 'the planet could wait.'], hi: 'wait.' },
  { ms: 2400, lines: ['It cannot.'], hi: 'cannot.' },
  { ms: 2600, lines: ['So we kept', 'the record.'], hi: 'record.' },
  { ms: 3400, lines: ['What is breaking.', 'What works.', 'What we can do.'], hi: 'works.' },
  { ms: 3800, lines: ['Every claim, with its source.', 'Every correction,', 'in daylight.'], hi: 'daylight.' },
  { ms: 3400, lines: ['No advertising.', 'No paid placement.', 'No ranking for money.'], hi: 'money.' },
  { ms: 4600, lines: ['We are the Commons.', 'The Record is our shared work.', 'x = x is the mark.'], hi: 'Commons.' },
  { ms: 3200, lines: ['Do not believe us.', 'Check us.'], hi: 'Check' },
];

const total = BEATS.length + 1;

function BeatLine({ text, hi }) {
  if (!hi || !text.includes(hi)) return <p className="film-reel-line">{text}</p>;
  const [before, ...rest] = text.split(hi);
  return (
    <p className="film-reel-line">
      {before}
      <span className="film-reel-hi">{hi}</span>
      {rest.join(hi)}
    </p>
  );
}

export default function RecordFilm() {
  const [scene, setScene] = useState(0);
  const [run, setRun] = useState(0);
  const last = scene === BEATS.length;
  const address = recordAddress('/x=x').replace(/^https?:\/\//, '');

  useEffect(() => {
    if (last) return undefined;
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
    <div className="film-reel" onClick={next} role="presentation">
      {TRACK_URL ? <audio src={TRACK_URL} autoPlay loop preload="auto" /> : null}

      {/* The record's own painting, never a second picture. */}
      <div aria-hidden="true" className="film-reel-ground">
        <img src={RECORD_COVER_MOBILE} alt="" decoding="async" />
      </div>
      <div aria-hidden="true" className="film-reel-veil" />

      {/* The mark is made behind the words, one stroke for every beat. */}
      <div aria-hidden="true" className="film-reel-spine">
        <FilmSpine revealed={last ? 6 : scene + 1} signal={last} />
      </div>

      <div className="film-reel-frame">
        <div className="film-reel-head">
          <span className="film-reel-stamp">The Record</span>
          <span className="film-reel-count">{String(Math.min(scene + 1, total)).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
        </div>
        <div className="film-reel-progress" aria-hidden="true">
          <i style={{ width: `${((last ? total : scene + 1) / total) * 100}%` }} />
        </div>

        <div className="film-reel-body" key={`${run}-${scene}`}>
          {last ? (
            <div className="film-reel-close">
              <FilmMark color="#e2602a" className="film-reel-mark" />
              <p className="film-reel-close-line">The planet needs us.</p>
              <p className="film-reel-close-note">Crises, solutions and actions, each with its source. Free to read. Anyone can add. Nobody owns it.</p>
              <p className="film-reel-address">{address}</p>
            </div>
          ) : (
            BEATS[scene].lines.map((line) => <BeatLine key={line} text={line} hi={BEATS[scene].hi} />)
          )}
        </div>

        <div className="film-reel-foot">
          <span className="film-reel-tap">{last ? 'Tap to play again' : 'Tap to continue'}</span>
          <span className="film-reel-tap">x = x</span>
        </div>
      </div>
    </div>
  );
}