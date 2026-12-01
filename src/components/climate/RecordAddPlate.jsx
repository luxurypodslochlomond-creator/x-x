import React from 'react';
import { Link } from 'react-router-dom';
import { RoomMarkCrisis, RoomMarkSolution, RoomMarkAction, RoomMarkGroups } from '@/components/climate/RoomMarks';

// ── ONE WAY IN, SAID IN WORDS ───────────────────────────────────────────────────
// Brian, 30 November: "it's still not obvious to me and looks like duplicate places."
//
// He was right twice over. This plate stood under a band that already said "Add to the
// record", and the plate said "Add an entry to the Record" again — two headings, one
// instruction, a few pixels apart. And its four doors were the room's own drawn marks,
// in a row, directly under the row of the room's own drawn marks: so the page showed
// Crises · Solutions · Actions in pictures, then the same four again in pictures, and a
// reader had no way of knowing one row took you somewhere and the other opened a form.
//
// So the marks are gone from here. The marks belong to the navigation and stay there,
// exactly once. The way in is now four buttons with words on them — a thing that looks
// like a button and says what it does. Same four kinds, same order (a crisis first,
// because it is what is at risk), same handler as every other door on the page.
const DOORS = [
  { type: 'climate_crisis', label: 'Add a crisis', ink: 'text-record-red', edge: 'border-record-red', Mark: RoomMarkCrisis },
  { type: 'solution', label: 'Add a solution', ink: 'text-record-botanical', edge: 'border-record-botanical', Mark: RoomMarkSolution },
  { type: 'action', label: 'Add an action', ink: 'text-record-action', edge: 'border-record-action', Mark: RoomMarkAction },
  { type: 'group', label: 'Start a group', ink: 'text-record-ink', edge: 'border-record-ink', Mark: RoomMarkGroups },
];

// tone="dark" is the band it stands in: on ink, the small print has to be paper and the
// one link in it has to be the record's yellow, or neither can be read at all.
export default function RecordAddPlate({ onPick, onWire, tone = 'paper' }) {
  const dark = tone === 'dark';
  return (
    <div>
      <div className="record-add-doors grid grid-cols-2 gap-2 lg:grid-cols-4">
        {DOORS.map(({ type, label, ink, edge, Mark }) => (
          <button
            key={type}
            type="button"
            onClick={() => onPick(type)}
            className={`record-add-door flex min-h-[54px] items-center justify-center gap-1.5 border-2 bg-record-paper px-2 py-2.5 text-center active:bg-record-ink/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-record-mark ${edge} ${ink}`}
          >
            <span aria-hidden="true" className="record-add-mark hidden shrink-0"><Mark size={24} /></span>
            <span aria-hidden="true" className="record-add-plus font-mono text-[15px] font-black leading-none">+</span>
            <span className="font-mono text-[11px] font-black uppercase leading-tight tracking-[0.06em]">{label}</span>
          </button>
        ))}
      </div>

      <p className={`record-add-source-note mt-2 text-[11px] font-mono leading-relaxed ${dark ? 'text-record-paper/80' : 'text-record-muted'}`}>
        Sharing news about something that has changed?{' '}
        <Link to="/ClimateWire?submit=1" onClick={onWire ? (event) => { event.preventDefault(); onWire(); } : undefined} className={`inline-flex min-h-11 items-center font-bold underline underline-offset-4 ${dark ? 'text-record-signal' : 'text-record-ink'}`}>Add to the Wire</Link>.
      </p>
    </div>
  );
}