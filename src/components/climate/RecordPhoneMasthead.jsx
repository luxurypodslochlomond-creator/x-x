import React, { useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import RecordTongueDoor from '@/components/climate/RecordTongueDoor';
import RecordTextSize from '@/components/climate/RecordTextSize';
import RecordRoomsBand from '@/components/climate/RecordRoomsBand';
import RecordTimeBar from '@/components/climate/RecordTimeBar';
import RecordPhoneIndex from '@/components/climate/RecordPhoneIndex';
import '@/components/climate/record-phone-masthead.css';

const QUERY = '(max-width: 639px)';
const snapshot = () => window.matchMedia(QUERY).matches;
function subscribe(listener) {
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', listener);
  return () => media.removeEventListener('change', listener);
}

// ── THE PHONE'S MASTHEAD: FOUR REGISTERS, AND EVERY ONE OF THEM DRAWN ─────────
// Brian, 10 December, from bed: "lost all coolasfuck top nav bro… don't feel old as fuck…
// crisis etc need to be coolasfuck… needs it back but better."
//
// He was right on both counts. The version before this cut the four-door row out to buy
// the painting forty pixels, and it did read as tidier — but it also took away the thing
// that made the top of the record feel like a record and not like a page: the marks.
//
// So nothing is cut now. Every band is drawn in the record's own hand, which is the only
// thing that was ever actually missing:
//
//   1. the yellow strip — the sentence, set once
//   2. the pivot line — home, the tongue, x = x held between two rules, the reader's size,
//      Explore. One size, one ink; the covenant earns the middle by being the one red word
//      in a line of ink, and by the hairlines running out of it like a printer's centre
//   3. the three rooms — index tabs: a rule in the room's own ink, then the room's printed
//      mass beside its name, then the line that says what the room holds
//   4. the four doors — a sheet of plates: Wire, Map, Wall, BASE 1, a hairline between each
//      pair, the printed mass above its word
//
// Colour is in three places only: the yellow strip, the three room tabs, and the one red
// part of each printed mark. Nothing is tinted, boxed or counted — a control panel shows
// its state, a masthead shows what it is made of.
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
          aria-label="The Commons front page, with every room open">
          <Home size={16} aria-hidden="true" />
        </Link>
        <RecordTongueDoor size={13} inline />
        <span className="record-phone-pivot" aria-hidden="true" />
        <RecordTextSize compact />
        <button type="button" onClick={onOpenContents} aria-expanded={contentsOpen}
          aria-controls="record-contents" className="record-phone-explore">
          Explore
        </button>
      </div>

      {/* The doors first, with x = x held between them: the nav a reader needs before the
          rooms they are standing in. */}
      <RecordPhoneIndex />
      <RecordRoomsBand phone />
    </div>
  );
}