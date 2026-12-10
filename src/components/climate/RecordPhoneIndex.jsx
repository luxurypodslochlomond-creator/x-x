import React from 'react';
import { useLocation } from 'react-router-dom';
import RecordNavDoor from '@/components/climate/RecordNavDoor';
import { MarkRecord } from '@/components/climate/RecordFootMarks';
import { RoomMarkCrisis, RoomMarkSolution, RoomMarkAction } from '@/components/climate/RoomMarks';

// Read the record first: home, what is at risk, what works, what can be done.
// Wire, Map, Wall and BASE 1 are ways to explore that same record.
const DOORS = [
  { to: '/TogetherChangeClimate?room=all', label: 'Commons', room: 'all', mark: MarkRecord },
  { to: '/TogetherChangeClimate?room=climate_crisis#record-room-climate_crisis', label: 'Crises', room: 'climate_crisis', mark: RoomMarkCrisis },
  { to: '/TogetherChangeClimate?room=solution#record-room-solution', label: 'Solutions', room: 'solution', mark: RoomMarkSolution },
  { to: '/TogetherChangeClimate?room=actions#record-room-actions', label: 'Actions', room: 'actions', mark: RoomMarkAction },
  { to: '/ClimateWire', label: 'Wire' },
  { to: '/ClimateMap', label: 'Map' },
  { to: '/ClimateCartoons', label: 'Wall' },
  { to: '/ClimateSearch', label: 'BASE 1' },
];

export default function RecordPhoneIndex() {
  const { pathname, search } = useLocation();
  const home = pathname === '/TogetherChangeClimate' || pathname === '/ClimatePlatform';
  const room = new URLSearchParams(search).get('room') || 'all';
  return (
    <nav aria-label="The Commons and its rooms" className="record-phone-index">
      {DOORS.map(({ to, label, room: roomKey, mark }) => (
        <RecordNavDoor key={to} to={to} label={label} mark={mark} size={28}
          active={roomKey ? home && room === roomKey : pathname === to}
          onClick={roomKey === 'all' ? () => window.scrollTo({ top: 0, behavior: 'instant' }) : undefined}
          className={`record-phone-index-door${roomKey && roomKey !== 'all' ? ' record-phone-room-door' : ''}`} />
      ))}
    </nav>
  );
}