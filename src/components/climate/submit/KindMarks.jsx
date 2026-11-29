import React from 'react';
import { RoomMarkSolution, RoomMarkCrisis, RoomMarkAction } from '@/components/climate/RoomMarks';

/* ── ONE HAND, EVERYWHERE SOMEBODY CHOOSES A ROOM ────────────────────────────────
   The Wire's kind was a dropdown — "What kind · Action / Crisis / Solution", a list of
   three words in a box, on the very screen where somebody is deciding what they are
   handing over. Nothing about a select says what a room is; it says field 14 of 22.

   The record's own form wears the four cut masses, and the plate on the record does too.
   The Wire wears the three that belong to it, in the same inks and the same hand, mark
   over word, so choosing a room looks the same everywhere on the record it happens.
   Values are the Wire's stored names; the labels are the reader's words. */
export const KINDS = [
  { value: 'milestone', label: 'Solution', Mark: RoomMarkSolution, ink: 'text-record-botanical', edge: 'border-b-record-botanical' },
  { value: 'emergency', label: 'Crisis', Mark: RoomMarkCrisis, ink: 'text-record-red', edge: 'border-b-record-red' },
  { value: 'initiative', label: 'Action', Mark: RoomMarkAction, ink: 'text-record-action', edge: 'border-b-record-action' },
];

export default function KindMarks({ value, onChange }) {
  return (
    <div className="flex items-stretch border-y border-[#141210]/25">
      {KINDS.map(({ value: option, label, Mark, ink, edge }, i) => {
        const on = value === option;
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            aria-pressed={on}
            className={`flex-1 flex flex-col items-center justify-center gap-1 px-1 py-2.5 min-h-[58px] border-b-2 text-[10px] font-black uppercase tracking-[0.08em] transition-colors ${
              i > 0 ? 'border-l border-l-[#141210]/20' : ''
            } ${on ? `text-[#141210] ${edge}` : 'text-[#6b6258] border-b-transparent'}`}
          >
            <span className={ink} aria-hidden="true"><Mark size={20} /></span>
            {label}
          </button>
        );
      })}
    </div>
  );
}