import React from 'react';
import { useLocation } from 'react-router-dom';
import RecordNavDoor from '@/components/climate/RecordNavDoor';
import RecordTongueDoor from '@/components/climate/RecordTongueDoor';

// Commons is the named home control beside x=x, not a second copy in this row.
const DOORS = [
  { to: '/ClimateWire', label: 'Wire' },
  { to: '/ClimateMap', label: 'Map' },
  { to: '/ClimateCartoons', label: 'Wall' },
  { to: '/ClimateSearch', label: 'BASE 1' },
];

export default function RecordPhoneIndex() {
  const { pathname } = useLocation();
  return (
    <nav aria-label="The record's doors" className="record-phone-index">
      {DOORS.map(({ to, label }) => (
        <RecordNavDoor key={to} to={to} label={label} size={26} active={pathname === to} className="record-phone-index-door" />
      ))}
      <RecordTongueDoor size={26} solidMark />
    </nav>
  );
}