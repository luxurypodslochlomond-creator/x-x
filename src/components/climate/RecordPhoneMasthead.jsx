import React, { useSyncExternalStore } from 'react';
import { Home } from 'lucide-react';
import RecordNavDoor from '@/components/climate/RecordNavDoor';
import RecordTongueDoor from '@/components/climate/RecordTongueDoor';
import RecordTextSize from '@/components/climate/RecordTextSize';
import RecordRoomsBand from '@/components/climate/RecordRoomsBand';
import RecordPhoneSecondary from '@/components/climate/RecordPhoneSecondary';
import { MarkExplore } from '@/components/climate/RecordFootMarks';
import '@/components/climate/record-phone-masthead.css';

const QUERY = '(max-width: 639px)';
const snapshot = () => window.matchMedia(QUERY).matches;
function subscribe(listener) {
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', listener);
  return () => media.removeEventListener('change', listener);
}

export default function RecordPhoneMasthead({ children, isRoom, onOpenContents, contentsOpen }) {
  const phone = useSyncExternalStore(subscribe, snapshot, () => false);
  if (!phone || isRoom) return children;
  return (
    <div className="record-phone-masthead">
      <div className="record-phone-tools" role="group" aria-label="The Commons and reading controls">
        <div className="record-phone-tools-side">
          <RecordNavDoor to="/TogetherChangeClimate?room=all" label="Commons" what="The Commons front page, with all rooms open."
            mark={Home} size={20} className="record-phone-home"
            onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })} />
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