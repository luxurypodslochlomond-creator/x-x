import React from 'react';
import { RoomMarkSolution, RoomMarkCrisis, RoomMarkAction, RoomMarkGroups } from '@/components/climate/RoomMarks';

// ── THE FOUR FORKS, AS THE RECORD'S OWN PLATES ────────────────────────────────
// Brian, 29 November: "the forks are not right bro… can't you make them the most
// coolasfuck forks every activist in world will love."
//
// What was there was a segmented control: four hairline cells, a mark at twenty pixels and
// a ten-pixel capital under it. That is the shape of a settings switch, and no amount of
// re-colouring makes a settings switch feel like a door.
//
// So each fork is a plate, the way everything else on this record is a plate: the room's
// drawn mark at thirty, the name in the record's heading face, and one plain sentence
// saying what goes in that room — because the person choosing is standing in a field with
// something to give, and "Solution" alone does not tell them whether their thing is one.
//
// The chosen plate fills with its room's ink, and its mark turns to paper. The record's
// one red stays on the three that are not chosen, which is where the marks were drawn to
// carry it: on a filled plate the whole mark is a stencil in paper, so the accent is paper
// too and the shape still reads at a glance. Same four doors, same order, same handler.
export const FORKS = [
  {
    type: 'climate_crisis', label: 'A crisis',
    line: 'Something the world needs to see, and where it came from.',
    Mark: RoomMarkCrisis, fill: 'bg-record-red', on: 'text-record-paper', mark: 'text-record-red',
  },
  {
    type: 'solution', label: 'A solution',
    line: 'Something that works, that others can copy.',
    Mark: RoomMarkSolution, fill: 'bg-record-botanical', on: 'text-record-paper', mark: 'text-record-botanical',
  },
  {
    type: 'action', label: 'An action',
    line: 'Something happening that people can join.',
    Mark: RoomMarkAction, fill: 'bg-record-action', on: 'text-record-ink', mark: 'text-record-action',
  },
  {
    type: 'group', label: 'A group',
    line: 'People working on the same thing, near you.',
    Mark: RoomMarkGroups, fill: 'bg-record-ink', on: 'text-record-paper', mark: 'text-record-ink',
  },
];

export default function ForkPlates({ value, onChange }) {
  return (
    <div role="group" aria-label="What are you adding to the record?" className="grid grid-cols-2 gap-2">
      {FORKS.map(({ type, label, line, Mark, fill, on, mark }) => {
        const chosen = value === type;
        return (
          <button
            key={type}
            type="button"
            onClick={() => onChange(type)}
            aria-pressed={chosen}
            className={`flex min-h-[124px] flex-col items-start justify-between gap-2.5 border-2 p-3 text-left transition-colors ${
              chosen
                ? `${fill} border-transparent ${on}`
                : 'border-[#141210]/20 bg-transparent text-[#141210] active:bg-[#141210]/5'
            }`}
          >
            <span aria-hidden="true" className={chosen ? '' : mark} style={chosen ? { '--room-accent': 'rgb(var(--record-paper))' } : undefined}>
              <Mark size={30} />
            </span>
            <span className="block">
              <span className="block font-heading text-[16px] font-bold leading-[1.05] tracking-[-0.02em]">{label}</span>
              <span className={`mt-1 block text-[11px] leading-[1.35] ${chosen ? 'opacity-85' : 'text-[#6b6258]'}`}>{line}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}