import React, { useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import RecordTongueDoor from '@/components/climate/RecordTongueDoor';
import RecordTextSize from '@/components/climate/RecordTextSize';
import RecordRoomsBand from '@/components/climate/RecordRoomsBand';
import RecordTimeBar from '@/components/climate/RecordTimeBar';
import '@/components/climate/record-phone-masthead.css';

const QUERY = '(max-width: 639px)';
const snapshot = () => window.matchMedia(QUERY).matches;
function subscribe(listener) {
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', listener);
  return () => media.removeEventListener('change', listener);
}

// ── THREE STRIPS, AND ONLY ONE OF THEM IS LOUD ────────────────────────────────
// The first cut of this put four bands above the painting: the sentence, a row of tools
// with a red x = x stuck in the middle of it, the three rooms, and then a fourth strip of
// four more doors. Every band had its own rule, its own type size and its own voice, so the
// top of the record read as a control panel bolted over a painting — which is what Brian
// meant by "weird but better… why not beautiful".
//
// The fault was never any single row. It was that four rows had been given the weight of
// one. A masthead is a sentence and a rule, and everything else is quieter than the thing
// it introduces.
//
// So there are three strips now, and each has exactly one job:
//
//   1. the yellow sentence — what this is, said once
//   2. one quiet line — home, the tongue, x = x, reading size, Explore. All the same size,
//      the same ink, spread evenly. x = x is the pivot, in the record's red, and it is a
//      word here rather than a stacked mark, because a mark with a caption under it in the
//      middle of a toolbar is a sticker, not a centre.
//   3. the three rooms — Crises, Solutions, Actions. This is the record's argument, so this
//      is the only line set large. What is at risk, what works, what you can do.
//
// The four doors that made the fourth strip — Wire, Map, Wall, BASE 1 — are not gone. They
// are in Explore, on the shelf written for them ("Ways in"), and on the record's foot. A
// door one tap inside the index is not a lost door; a fourth band of chrome on every page
// of the record was costing more than it gave.
export default function RecordPhoneMasthead({ children, isRoom, onOpenContents, contentsOpen }) {
  const phone = useSyncExternalStore(subscribe, snapshot, () => false);
  if (!phone || isRoom) return children;
  return (
    <div className="record-phone-masthead">
      <RecordTimeBar onOpenContents={onOpenContents} contentsOpen={contentsOpen} />
      <div className="record-phone-tools">
        <Link to="/TogetherChangeClimate?room=all" className="record-phone-home"
          aria-label="The Commons front page, with every room open">
          <Home size={17} aria-hidden="true" />
        </Link>
        <RecordTongueDoor size={13} inline />
        <Link to="/XEqualsX" className="record-phone-mark" aria-label="x = x — the principle behind the Commons">
          x = x
        </Link>
        <RecordTextSize compact />
        <button type="button" onClick={onOpenContents} aria-expanded={contentsOpen}
          aria-controls="record-contents" className="record-phone-explore">
          Explore
        </button>
      </div>
      <RecordRoomsBand phone />
    </div>
  );
}