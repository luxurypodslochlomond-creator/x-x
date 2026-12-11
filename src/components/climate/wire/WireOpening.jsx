import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, ArrowRight } from 'lucide-react';
import RecordPaintedBand from '@/components/climate/RecordPaintedBand';
import '@/components/climate/wire/wire-page.css';

// ── THE WIRE, IN THE SAME ROOM AS THE FOUNDER AND x = x ────────────────────────
// Brian, 28 November: "thinking the wire needs same magic as founder and x=x and record
// bro … sure everything connected and colour evident".
//
// He was right, and the fault was the same one x = x had: the page was mounted inside the
// record's own shell — the painting already fixed behind it — and then painted itself an
// opaque paper on the first band, so the one room that carries the dated updates had no
// record behind it and no head of its own. The list is good; it simply began with a heading
// at the top of a white page.
//
// So the Wire opens the way the founder's page and x = x open: the painting is the ground,
// the name is set in the record's display face, the small line above it is the record's
// signal yellow in caps, and the reading below sits on a paper sheet laid on the painting.
// The three kinds are printed here as solid blocks of their own ink — red for a crisis,
// green for a solution, blue for an action — because colour is how a reader knows, before
// reading a word, which of these is a warning and which is something that works.
const KEYS = [
  { id: 'emergency', word: 'Crisis', tone: 'crisis', note: 'something getting worse' },
  { id: 'milestone', word: 'Solution', tone: 'solution', note: 'something that works' },
  { id: 'initiative', word: 'Action', tone: 'action', note: 'something to join' },
];

export default function WireOpening({ onAdd, kind = 'all', onKindChange }) {
  // ── THE THREE KINDS ARE THE FILTER ───────────────────────────────────────────
  // Brian, 9 December: "the wire could be more clickable bro in places for right reasons".
  // The three blocks at the top already say what a crisis, a solution and an action are,
  // and did nothing when a thumb pressed them — on the one page where the printed thing IS
  // the question a reader arrives with. Press one and the Wire shows only those; press the
  // same one again and it shows everything. The list is brought up under the thumb as well,
  // because a press that changes something four screens below the fold feels like nothing
  // happened at all.
  const showKind = (id) => {
    if (!onKindChange) return;
    onKindChange(kind === id ? 'all' : id);
    const list = document.querySelector('.news-index');
    if (list) list.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <RecordPaintedBand continuous className="wire-hero">
      <div className="wire-hero-inner">
        {/* ── WHERE THIS ROOM SITS, IN THE FIRST LINE ─────────────────────────────
            Brian, 9 December: "on the wire says commons at top it's moving me up bro …
            what difference between on the record the commons and the wire bro". The kicker
            named The Commons as though it were a peer of the page under it, so tapping it
            was a surprise rather than a step. It says what it is now: the whole place, of
            which this is the dated room. */}
        <p className="wire-kicker"><Link to="/TogetherChangeClimate">The Record</Link> · the dated room</p>
        <h1 id="the-wire" className="wire-title">The Wire</h1>
        {/* ── NOT A FORECAST ────────────────────────────────────────────────────────
            Brian, 11 December: the record needs to be more activist without being less
            honest. This sentence described the Wire's filing system — dated, sourced,
            checked — and never said why a dated room exists at all. It leads with the
            position now and keeps every guarantee it had: the day, the origin, the name of
            the checker, and the one line that makes a wire useful instead of merely news. */}
        <p className="wire-standfirst">
          Nothing here is a forecast. What changed and the day it changed, who says so, who checked
          it — and what another community can copy from it.
        </p>
        <ul className="wire-keys" aria-label="What an update can be filed as — press one to see only those">
          {KEYS.map(({ id, word, tone, note }) => (
            <li key={word}>
              <button
                type="button"
                className="wire-key"
                aria-pressed={kind === id}
                onClick={() => showKind(id)}
              >
                <strong className={`wire-key-mark wire-key-${tone}`}>{word}</strong>
                <span>{note}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="wire-hero-actions">
          <button type="button" className="wire-add" onClick={onAdd}>
            <Plus size={18} aria-hidden="true" />
            Add to the Wire
          </button>
          <Link to="/TogetherChangeClimate" className="wire-record-door">
            Browse the record by subject
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <p className="wire-hero-foot">
          Free to read, no account needed · <Link to="/ClimateMethod">how an entry is checked</Link>
        </p>
      </div>
    </RecordPaintedBand>
  );
}