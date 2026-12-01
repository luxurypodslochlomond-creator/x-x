import React from 'react';
import { RoomMarkCrisis, RoomMarkSolution, RoomMarkAction, RoomMarkGroups } from '@/components/climate/RoomMarks';
const MARKS = { climate_crisis: RoomMarkCrisis, solution: RoomMarkSolution, action: RoomMarkAction, group: RoomMarkGroups };

// ── THE WAY IN, IN THE ROOM SHE IS STANDING IN ────────────────────────────────
// Janine, 30 November: "Still not sure where to go to add to the crises or solutions."
//
// She was right and nothing was missing. The band above the pictures already asks, in
// plain words, and its four doors work. But the moment a reader taps Crises the page
// carries them down to the crises entries — and the way in is now behind them, off the
// top of the screen. The record had one door, and using a room walked past it.
//
// So each room carries its own door, under its own name, where the reader is already
// looking. Same form, same handler, one line. It is a second door into one room, not a
// second way of doing anything.
export default function RecordRoomAdd({ kind, label, ink = 'text-record-ink', onAdd }) {
  const Mark = MARKS[kind] || RoomMarkGroups;
  return (
    <button
      type="button"
      onClick={() => onAdd(kind)}
      className={`record-room-add mb-5 flex min-h-[48px] w-full items-center justify-center gap-2 border-2 border-record-ink/25 px-4 py-3 active:border-record-ink active:bg-record-ink/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-record-mark ${ink}`}
    >
      <span aria-hidden="true" className="record-room-add-mark hidden shrink-0"><Mark size={20} /></span>
      <span aria-hidden="true" className="font-mono text-[15px] font-black leading-none">+</span>
      <span className="font-mono text-[12px] font-black uppercase tracking-[0.12em]">{label}</span>
    </button>
  );
}