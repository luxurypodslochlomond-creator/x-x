import React, { useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';
import RecordRoomsBand from '@/components/climate/RecordRoomsBand';
import RecordTimeBar from '@/components/climate/RecordTimeBar';
import RecordPhoneIndex from '@/components/climate/RecordPhoneIndex';
import { MarkExplore, MarkRecord, MarkXEqualsX } from '@/components/climate/RecordFootMarks';
import '@/components/climate/record-phone-masthead.css';

const QUERY = '(max-width: 639px)';
const snapshot = () => window.matchMedia(QUERY).matches;
function subscribe(listener) {
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', listener);
  return () => media.removeEventListener('change', listener);
}

// Equal outer tracks centre the drawn x=x on the viewport, not on leftover space.
// Language belongs among the drawn doors, not beside the mark as a tiny setting.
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
          <MarkRecord size={26} />
        </Link>
        <Link to="/XEqualsX" className="record-phone-mark"
          aria-label="x = x — the principle behind the record">
          <MarkXEqualsX size={34} />
        </Link>
        <button type="button" onClick={onOpenContents} aria-expanded={contentsOpen}
          aria-controls="record-contents" aria-label="Explore the record"
          title="Explore the record" className="record-phone-explore">
          <MarkExplore size={26} />
        </button>
      </div>

      <RecordPhoneIndex />
      <RecordRoomsBand phone />
    </div>
  );
}