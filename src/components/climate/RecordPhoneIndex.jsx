import React from 'react';
import RecordNavDoor from '@/components/climate/RecordNavDoor';

// ── THE OTHER FOUR DOORS, AS A STRIP OF PRINTED PLATES ────────────────────────
// Brian, 10 December: "lost all coolasfuck top nav bro… needs it back but better."
//
// He had it right. This row was cut because four small icons under three big room names
// looked like a toolbar bolted under a title — but the fault was the drawing, not the row.
// The record already owns a vocabulary for a door: a printed mass, rectangles and blocks,
// one part in the record's red, cut to survive nineteen pixels. Four of those on a strip of
// bone, each with its name beneath in the printer's upper case, is not a toolbar. It is a
// sheet of plates, and it is the same hand as every mark on the record.
//
// So the row is back, and what changed is that it is now drawn instead of assembled:
// four equal cells, a hairline between each pair like the rule between plates on a sheet,
// the mark above its word. Nothing is tinted, nothing is boxed, nothing is a button shape.
//
// The names are the words a reader already uses out loud — the Wire, the Map, the Wall,
// BASE 1 — because a door is worth nothing if the reader has to learn its label first.
const DOORS = [
  { to: '/ClimateWire', label: 'Wire' },
  { to: '/ClimateMap', label: 'Map' },
  { to: '/ClimateCartoons', label: 'Wall' },
  { to: '/ClimateSearch', label: 'BASE 1' },
];

export default function RecordPhoneIndex() {
  return (
    <nav aria-label="The rest of the record" className="record-phone-index">
      {DOORS.map(({ to, label }) => (
        <RecordNavDoor key={to} to={to} label={label} size={24} className="record-phone-index-door" />
      ))}
    </nav>
  );
}