import React from 'react';
import RecordTimeBar from '@/components/climate/RecordTimeBar';
import RecordPhoneDoors from '@/components/climate/RecordPhoneDoors';
import useRecordPhone from '@/components/climate/useRecordPhone';
import '@/components/climate/record-phone-masthead.css';


// ── TWO BANDS, AND THE SECOND ONE IS THE WHOLE WAY THROUGH ─────────────────────
// Brian, 10 December: "top nav coolasfuck could be on one line bro? x = x could be in
// middle bro know what I mean?"
//
// The phone had grown to three bands: the yellow sentence, a row holding the tongue and
// x = x, and then a row of five doors with their names under them. The two rows below the
// sentence were one idea split in two — the mark and the doors are the same set of drawn
// marks — and the row that already does the job properly was sitting in the desk's
// masthead, never once drawn on a handset: six doors and Explore, seven cells, with x = x
// fourth of seven and therefore on the middle of the glass. It was written for a phone on
// 2 December, with the arithmetic of the middle worked out in the file, and a phone had
// not seen it.
//
// So it is drawn now. One line of doors, x = x in the middle, and the tongue back in the
// yellow band where it has room to say which tongue it is — two bands instead of three,
// and a whole row of pinned header given back to the page.
export default function RecordPhoneMasthead({ children, onOpenContents, contentsOpen }) {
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

      <RecordPhoneDoors onOpenContents={onOpenContents} contentsOpen={contentsOpen} />
    </div>
  );
}