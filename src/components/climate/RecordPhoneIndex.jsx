import React from 'react';
import RecordNavDoor from '@/components/climate/RecordNavDoor';
import RecordTongueDoor from '@/components/climate/RecordTongueDoor';

// ── THE FRONT PAGE IS A DOOR WITH ITS NAME ON IT ───────────────────────────────
// Brian, 10 December: "where's commons". He was right to ask, and the fault was ours: the
// only way to the front page on a phone was the little register mark at the top left, which
// carries no word. A door with no name is a door a reader has to be taught, and nobody had
// been taught. The Commons stands first now, drawn in the record's own mark, named.
const DOORS = [
  { to: '/TogetherChangeClimate', label: 'Commons' },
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
      <RecordTongueDoor size={26} solidMark />
    </nav>
  );
}