import React from 'react';
import RecordNavDoor from '@/components/climate/RecordNavDoor';
import RecordTongueDoor from '@/components/climate/RecordTongueDoor';

// All five doors share a drawing slot and a caption baseline, language included.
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
        <RecordNavDoor key={to} to={to} label={label} size={30} className="record-phone-index-door" />
      ))}
      <RecordTongueDoor size={30} solidMark />
    </nav>
  );
}