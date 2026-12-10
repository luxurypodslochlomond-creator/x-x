import React from 'react';
import LanguageStatus from '@/components/climate/LanguageStatus';
import RecordTextSize from '@/components/climate/RecordTextSize';
import RecordTongueDoor from '@/components/climate/RecordTongueDoor';

// ── THE READING CONTROLS, AND NOTHING ELSE ─────────────────────────────────────
// The three rooms used to be handed to this component and ordered around the reading
// controls, which only ever worked on a desk: on a phone the masthead does not draw its
// children at all, so the one band a reader most needs was the one thing that never reached
// a handset. The band is drawn by the layout itself now, outside that trap, so it stands
// under the doors on every page at every width — in the Commons' own hand, once.
//
// What is left here is what this file was for: the tongue, the reading size and the
// translation notice, kept together.
export default function RecordMastheadTail() {
  return (
    <div className="record-reading-controls mx-auto w-full max-w-[1100px] px-2 sm:px-4 sm:pb-1 lg:max-w-[1440px] lg:px-10 lg:pb-2">
      <LanguageStatus />
      <div className="flex items-center justify-between gap-2 sm:mt-1 lg:justify-end">
        <div className="sm:hidden">
          <RecordTongueDoor size={15} inline />
        </div>
        <RecordTextSize />
      </div>
    </div>
  );
}