import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
// ── NO SENTENCE UNDER EACH ROOM ANY MORE ───────────────────────────────────────
// "What is at risk", "What works", "What you can do" ran under the three names on a phone,
// which turned the record's backbone into three website tabs with subtitles — the "hints all
// over place" of 10 December. The mark says what the room holds; the ink says which room it
// is. A reader who wants the sentence gets it on the room itself, where there is room for it.
// The room is selected by the query the Commons already reads, then the page is walked to
// the room itself. Without the query the door only scrolled: the room was never chosen, so
// the record opened on "all" and the door named a room it had not opened.
// The address lives on the room rather than being built inside the render, so the one line
// on x = x that offers the three rooms opens exactly the doors this band opens.
export const ROOMS = [
  { key: 'climate_crisis', kind: 'crisis', label: 'Crises', Mark: RoomMarkCrisis, to: '/TogetherChangeClimate?room=climate_crisis#record-room-climate_crisis' },
  { key: 'solution', kind: 'solution', label: 'Solutions', Mark: RoomMarkSolution, to: '/TogetherChangeClimate?room=solution#record-room-solution' },
  { key: 'actions', kind: 'action', label: 'Actions', Mark: RoomMarkAction, to: '/TogetherChangeClimate?room=actions#record-room-actions' },
];

// One read per visit, shared by every page: the counts are the record's own, taken the way
// the front page takes them, so the band can never disagree with the page it points at.
let countsRequest = null;
export function readCounts() {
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
  const navigate = useNavigate();
  // ── THE ROOM OPENS WHEN THE FINGER LIFTS, NOT WHEN THE BROWSER AGREES ─────────
  // Brian, 10 December: "doesn't change page too late." He was feeling the same fault the
  // masthead doors were fixed for: on a handset the browser drops the click whenever the
  // gesture looked even slightly like something else — a thumb that travelled a few pixels,
  // a finger that landed while the band was still settling. The reader sees a door that did
  // not open, so they tap again. This band stands on every page and is the record's main way
  // into its three rooms, so it answers the same way the masthead does: navigate the moment
  // the finger lifts, if it lifted on the same door it went down on. The click that follows
  // is swallowed, so a page never opens twice. A finger that DRAGS is scrolling, and a mouse
  // is untouched.
  const downAt = useRef(null);
  const opened = useRef(false);

  const door = (to) => ({
    onPointerDown: (event) => {
      if (event.pointerType === 'mouse') return;
      downAt.current = { x: event.clientX, y: event.clientY, to };
      opened.current = false;
    },
    onPointerUp: (event) => {
      const from = downAt.current;
      downAt.current = null;
      if (!from || from.to !== to || event.pointerType === 'mouse') return;
      if (Math.abs(event.clientX - from.x) > 12 || Math.abs(event.clientY - from.y) > 12) return;
      opened.current = true;
      window.setTimeout(() => { opened.current = false; }, 900);
      navigate(to);
    },
    onClick: (event) => {
      if (opened.current) { opened.current = false; event.preventDefault(); }
    },
  });

  // The figures are read on every width now. They were desk-only, which made the phone a
  // band of three words while the Commons showed three rooms with their counts — the same
  // small difference that made one record look like two.
  useEffect(() => {
    let live = true;
    readCounts().then((value) => { if (live) setCounts(value); });
    return () => { live = false; };
  }, []);

  return (
    <nav aria-label="The three rooms of the record" className="record-rooms-band">
      {ROOMS.map(({ key, kind, label, Mark, to }) => {
        return (
          <Link key={key} to={to} {...door(to)} className="record-rooms-room" data-record-kind={kind}>
            {/* ── THE ROOM'S OWN MASS, ON A PHONE TOO ──────────────────────────────
                It was desk-only, on the reasoning that a phone had no room for a mark beside
                a word. It has fourteen pixels, and without them the three rooms were three
                coloured words — which is what Brian meant by "too nah". The mass is the
                record's whole vocabulary in one shape: the ground broken, the ground mended,
                the ground stepped up. It belongs on the tab, not only on the desk. */}
            <span className="record-rooms-mark" aria-hidden="true"><Mark size={18} /></span>
            <span className="record-rooms-name">{label}</span>
            <span className="record-rooms-count">{counts[key] ?? 0}</span>
          </Link>
        );
      })}
    </nav>
  );
}