import React from 'react';
import RecordNavDoor from '@/components/climate/RecordNavDoor';

// ── THE FOUR DOORS, AND NOTHING ELSE IN THE ROW ────────────────────────────────
// Brian, 10 December: "hints all over place… looks broken."
//
// x = x used to stand in the middle of this row, which made five cells where the mark took
// width from the two doors either side of it: at 393 pixels each door had about sixty, and
// the record's printed masses — which are made of blocks and need room to be blocks —
// collapsed into four dark smudges with a word under each. That is the "looks broken".
//
// The covenant has moved up to the pivot line, where it belongs and where it has air
// around it, and the row is four equal doors again. Four cells on a phone is about ninety
// pixels each: the drawing leads at twenty-six, the word sits under it like a plate
// caption, and the mark reads as the mark.
const DOORS = [
  { to: '/ClimateWire', label: 'Wire' },
  { to: '/ClimateMap', label: 'Map' },
  { to: '/ClimateCartoons', label: 'Wall' },
  { to: '/ClimateSearch', label: 'BASE 1' },
];

export default function RecordPhoneIndex() {
  return (
    <nav aria-label="The record's doors" className="record-phone-index">
      {DOORS.map(({ to, label }) => (
        <RecordNavDoor key={to} to={to} label={label} size={26} className="record-phone-index-door" />
      ))}
    </nav>
  );
}