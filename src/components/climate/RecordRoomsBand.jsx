import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { RoomMarkCrisis, RoomMarkSolution, RoomMarkAction } from '@/components/climate/RoomMarks';
import { base44 } from '@/api/base44Client';
import '@/components/climate/record-rooms-band.css';

// ── THE RECORD'S BACKBONE, ON EVERY PAGE ────────────────────────────────────────
// Brian, 3 December: "crisis solutions actions… be good to see these on every page where
// relevant bro and unifies across pages somehow bro as this what we're all about right?"
//
// They were only ever on the front page, so a reader who arrived on the wire, the wall or
// the map never learned what the record is made of. This is the same three rooms, in the
// same hand and the same words, one line deep, at the head of every other page — and each
// one opens the room it names on the front page.
const ROOMS = [
  { key: 'climate_crisis', kind: 'crisis', label: 'Crises', Mark: RoomMarkCrisis },
  { key: 'solution', kind: 'solution', label: 'Solutions', Mark: RoomMarkSolution },
  { key: 'actions', kind: 'action', label: 'Actions', Mark: RoomMarkAction },
];

// One read per visit, shared by every page: the counts are the record's own, taken the way
// the front page takes them, so the band can never disagree with the page it points at.
let countsRequest = null;
function readCounts() {
  if (!countsRequest) {
    const count = (entity, query) => base44.entities[entity].count(query).catch(() => null);
    countsRequest = Promise.all([
      count('ClimateSolution', { entry_type: 'climate_crisis' }),
      count('ClimateSolution', { entry_type: 'solution' }),
      base44.entities.ClimateAction.count({}).catch(() => null),
    ]).then(([climate_crisis, solution, actions]) => ({ climate_crisis, solution, actions }));
  }
  return countsRequest;
}

export default function RecordRoomsBand() {
  const [counts, setCounts] = useState({});
  useEffect(() => {
    let live = true;
    readCounts().then((value) => { if (live) setCounts(value); });
    return () => { live = false; };
  }, []);

  return (
    <nav aria-label="The three rooms of the record" className="record-rooms-band">
      {ROOMS.map(({ key, kind, label, Mark }) => (
        <Link key={key} to={`/TogetherChangeClimate#record-room-${key}`} className="record-rooms-room" data-record-kind={kind}>
          <span className="record-rooms-mark" aria-hidden="true"><Mark size={22} /></span>
          <span className="record-rooms-name">{label}</span>
          {typeof counts[key] === 'number' && <span className="record-rooms-count">{counts[key]}</span>}
        </Link>
      ))}
    </nav>
  );
}