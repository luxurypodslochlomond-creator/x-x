import React, { useSyncExternalStore } from 'react';
import LanguageStatus from '@/components/climate/LanguageStatus';
import RecordTextSize from '@/components/climate/RecordTextSize';
import RecordTongueDoor from '@/components/climate/RecordTongueDoor';
import RecordRoomsBand from '@/components/climate/RecordRoomsBand';

const PHONE = '(max-width: 639px)';
const isPhone = () => window.matchMedia(PHONE).matches;
const serverSnapshot = () => false;
function subscribe(listener) {
  const media = window.matchMedia(PHONE);
  media.addEventListener('change', listener);
  return () => media.removeEventListener('change', listener);
}

export default function RecordMastheadTail({ showRooms }) {
  const phone = useSyncExternalStore(subscribe, isPhone, serverSnapshot);
  // Reorder the actual controls, not just their paint, so keyboard and screen-reader
  // navigation follow the visible order. Keys keep the reader's choices mounted.
  const rooms = showRooms ? <RecordRoomsBand key="rooms" /> : null;
  const reading = (
    <div key="reading" className="record-reading-controls mx-auto w-full max-w-[1100px] px-2 sm:px-4 sm:pb-1 lg:max-w-[1440px] lg:px-10 lg:pb-2">
      <LanguageStatus />
      <div className="flex items-center justify-between gap-2 sm:mt-1 lg:justify-end">
        <div className="sm:hidden">
          <RecordTongueDoor size={15} inline />
        </div>
        <RecordTextSize />
      </div>
    </div>
  );
  return <>{phone ? [rooms, reading] : [reading, rooms]}</>;
}