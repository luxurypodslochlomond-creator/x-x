import React, { useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';
import RecordTongueDoor from '@/components/climate/RecordTongueDoor';
import RecordRoomsBand from '@/components/climate/RecordRoomsBand';
import RecordTimeBar from '@/components/climate/RecordTimeBar';
import RecordPhoneIndex from '@/components/climate/RecordPhoneIndex';
import { MarkExplore, MarkRecord } from '@/components/climate/RecordFootMarks';
import '@/components/climate/record-phone-masthead.css';

const QUERY = '(max-width: 639px)';
const snapshot = () => window.matchMedia(QUERY).matches;
function subscribe(listener) {
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', listener);
  return () => media.removeEventListener('change', listener);
}

// ── THE PHONE'S MASTHEAD: THREE BANDS, EVERY ONE OF THEM A DRAWING ────────────
// Brian, 10 December, twice in ten minutes: "too big on mobile, loses Explore coolasfuck
// symbol… hints all over place… crisis etc feel old, not coolasfuck."
//
// He was describing a real fault, and it was not the size of any one row. It was that the
// top of the record had become four registers of CONTROLS — a house icon, a word for the
// tongue, the words "Reading largest", the word "Explore", five cells of doors with the
// covenant wedged in the middle of them, then three coloured tabs with a sentence under
// each. Seven destinations and five labels before the painting. A control panel, not a
// masthead, and a control panel is exactly what looks old.
//
// So it is three bands, and each one is a drawing rather than a label:
//
//   1. the yellow sentence — set once, as it always was
//   2. the pivot line — the record's own bound register, the tongue, then x = x held
//      between two hairlines, then Explore as its four-square drawing. No word on the
//      line except the covenant, which is the one word that is a mark.
//   3. the record itself — four doors, then the three rooms, marks leading, words small
//      beneath or beside. Colour comes from the room's own ink and from the one red part
//      of each mark. Nothing is tinted, ruled like a tab, or captioned twice.
//
// The reading size did not vanish: it is a reading setting, so it lives in the Explore
// sheet, where a reader is already choosing how to read. Everything a phone needs to get
// anywhere is on the glass in two bands instead of four.
export default function RecordPhoneMasthead({ children, isRoom, onOpenContents, contentsOpen }) {
  const phone = useSyncExternalStore(subscribe, snapshot, () => false);
  // ── ON EVERY PAGE, INCLUDING THE ROOMS ────────────────────────────────────
  // This used to hand back `children` on a room page, which meant the wall, the wire and
  // the map opened on a phone with no nav at all: a reader could arrive from a shared link
  // and have no way through the record. The room's own furniture still leads the page —
  // the nav simply sits above it, the way a masthead sits above a chapter.
  if (!phone) return children;
  return (
    <div className="record-phone-masthead">
      <RecordTimeBar onOpenContents={onOpenContents} contentsOpen={contentsOpen} />

      <div className="record-phone-tools">
        <Link to="/TogetherChangeClimate?room=all" className="record-phone-home"
          aria-label="The Commons front page, with every room open" title="The Commons">
          <MarkRecord size={20} />
        </Link>
        <RecordTongueDoor size={13} inline />
        <span className="record-phone-pivot" aria-hidden="true" />
        <Link to="/XEqualsX" className="record-phone-mark"
          aria-label="x = x — the principle behind the record">
          x = x
        </Link>
        <span className="record-phone-pivot" aria-hidden="true" />
        <button type="button" onClick={onOpenContents} aria-expanded={contentsOpen}
          aria-controls="record-contents" aria-label="Explore the record"
          title="Explore the record" className="record-phone-explore">
          <MarkExplore size={20} />
        </button>
      </div>

      <RecordPhoneIndex />
      <RecordRoomsBand phone />
    </div>
  );
}