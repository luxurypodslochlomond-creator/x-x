import React from 'react';
import RecordRoomsBand from '@/components/climate/RecordRoomsBand';
import RecordTimeBar from '@/components/climate/RecordTimeBar';
import RecordPhoneIndex from '@/components/climate/RecordPhoneIndex';
import RecordPhoneTools from '@/components/climate/RecordPhoneTools';
import useRecordPhone from '@/components/climate/useRecordPhone';
import '@/components/climate/record-phone-masthead.css';


// Equal outer tracks centre the drawn x=x on the viewport, not on leftover space.
// Language belongs among the drawn doors, not beside the mark as a tiny setting.
export default function RecordPhoneMasthead({ children, isRoom, onOpenContents, contentsOpen }) {
  const phone = useRecordPhone();
  // ── ON EVERY PAGE, INCLUDING THE ROOMS ────────────────────────────────────
  // This used to hand back `children` on a room page, which meant the wall, the wire and
  // the map opened on a phone with no nav at all: a reader could arrive from a shared link
  // and have no way through the record. The room's own furniture still leads the page —
  // the nav simply sits above it, the way a masthead sits above a chapter.
  if (!phone) return children;
  return (
    <div className="record-phone-masthead">
      <RecordTimeBar onOpenContents={onOpenContents} contentsOpen={contentsOpen} />

      <RecordPhoneTools onOpenContents={onOpenContents} contentsOpen={contentsOpen} />

      <RecordPhoneIndex />
      <RecordRoomsBand phone />
    </div>
  );
}