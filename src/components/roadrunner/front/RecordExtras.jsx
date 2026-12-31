import React from 'react';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── WHAT IS LEFT AT THE FOOT OF THE PHONE'S FRONT DOOR ────────────────────────
// Two folded drawers lived here: "crossing papers & road hazards" and "the wave". On a
// handset that put the hazards board and the whole crossing set behind a collapsed fold at
// the very bottom of the front door — Brian, 31 December: "seen lost on homepage". A fold at
// the foot of a page is where a thing goes when nobody decided where it belongs.
//
// The hazards are on the sheet of loads now, because their own line counts loads. The
// crossing papers are in the papers room and the drawer, which is where a man checks them.
// The wave is off the door. So the only thing a stranger needs told down here is the one
// fact that is true of the whole book, and it says it in one line.
export default function RecordExtras() {
  const { t } = useRoadrunnerLanguage();
  return (
    <div className="rr-record-extras">
      <p className="rr-record-note">{t('Saved in this browser. Not yet a shared fleet book.')}</p>
    </div>
  );
}