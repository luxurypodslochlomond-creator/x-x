import React from 'react';
import { Link } from 'react-router-dom';
import RecordNavDoor from '@/components/climate/RecordNavDoor';

// ── THE RECORD'S TOP-LEVEL NAV, WITH x = x HELD IN THE MIDDLE OF IT ───────────
// Brian, 10 December, 5am, needing to publish and sleep: "bring back top level coolasfuck
// nav bro with x=x in middle."
//
// Two things were wrong. The row was missing from the room pages altogether, so a reader
// on the wall had no way through the record at all — and the mark itself was sitting in the
// control line above, among the tongue and the reading size, where it read as one more
// setting rather than as the thing the record is built on.
//
// So the doors are the top-level nav, and x = x is the centre of it: two doors, the mark,
// two doors. Not a caption, not a sticker — the pivot the four doors hang from, printed in
// the record's own red the way a rule is set down the middle of a sheet. The doors either
// side are the record's printed masses; the covenant between them is the reason they exist.
const DOORS = [
  { to: '/ClimateWire', label: 'Wire' },
  { to: '/ClimateMap', label: 'Map' },
  { to: '/ClimateCartoons', label: 'Wall' },
  { to: '/ClimateSearch', label: 'BASE 1' },
];

const door = ({ to, label }) => (
  <RecordNavDoor key={to} to={to} label={label} size={24} className="record-phone-index-door" />
);

export default function RecordPhoneIndex() {
  return (
    <nav aria-label="The record's doors" className="record-phone-index">
      {DOORS.slice(0, 2).map(door)}
      <Link to="/XEqualsX" className="record-phone-index-mark"
        aria-label="x = x — the principle behind the record">
        x = x
      </Link>
      {DOORS.slice(2).map(door)}
    </nav>
  );
}