import React, { useSyncExternalStore } from 'react';
import { Home } from 'lucide-react';
import RecordNavDoor from '@/components/climate/RecordNavDoor';
import RecordTongueDoor from '@/components/climate/RecordTongueDoor';
import RecordTextSize from '@/components/climate/RecordTextSize';
import RecordRoomsBand from '@/components/climate/RecordRoomsBand';
import RecordPhoneSecondary from '@/components/climate/RecordPhoneSecondary';
import RecordTimeBar from '@/components/climate/RecordTimeBar';
import { MarkExplore } from '@/components/climate/RecordFootMarks';
import '@/components/climate/record-phone-masthead.css';

const QUERY = '(max-width: 639px)';
const snapshot = () => window.matchMedia(QUERY).matches;
function subscribe(listener) {
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', listener);
  return () => media.removeEventListener('change', listener);
}

// ── THE PHONE'S WHOLE MASTHEAD, IN ONE PLACE ──────────────────────────────────
// The phone gets this and nothing else. The desk's masthead (the yellow sentence, the
// imprint, the rail of doors, the reading controls) is passed in as children and is not
// drawn here — so the yellow bar, the three rooms and the tongue can never appear twice
// on a handset, which is exactly what happened the first time this was cut in.
//
// The order is the record's own argument, top to bottom:
//   1. the sentence, and the controls a thumb actually reaches for
//   2. x = x, the line the whole record rests on, dead centre
//   3. Crises · Solutions · Actions — what is at risk, what works, what you can do
//   4. four quieter ways onward
// No counts, no dotted leaders, no tinted cells: the three purposes are words, at the
// size words are read, with the room's own ink under each.
export default function RecordPhoneMasthead({ children, isRoom, onOpenContents, contentsOpen }) {
  const phone = useSyncExternalStore(subscribe, snapshot, () => false);
  if (!phone || isRoom) return children;
  return (
    <div className="record-phone-masthead">
      <RecordTimeBar onOpenContents={onOpenContents} contentsOpen={contentsOpen} />
      <div className="record-phone-tools" role="group" aria-label="The Commons and reading controls">
        <div className="record-phone-tools-side">
          <RecordNavDoor to="/TogetherChangeClimate?room=all" label="Commons"
            what="The Commons front page, with every room open." mark={Home} size={20}
            className="record-phone-home" />
          <RecordTongueDoor size={14} inline />
        </div>
        <RecordNavDoor to="/XEqualsX" label="PLATFORM" size={28}
          what="The principle behind the Commons: x equals x." />
        <div className="record-phone-tools-side">
          <RecordTextSize compact />
          <RecordNavDoor to="/ClimateGuide" label="Explore" mark={MarkExplore} size={18}
            asButton onClick={onOpenContents} expanded={contentsOpen} controls="record-contents"
            active={contentsOpen} popup={false} className="record-phone-explore" />
        </div>
      </div>
      <RecordRoomsBand phone />
      <RecordPhoneSecondary />
    </div>
  );
}