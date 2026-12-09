import React, { useMemo, useState } from 'react';
import CeewRoomDrawing from '@/components/climate/ceew/CeewRoomDrawing';

// The bench. The count first, because the count is the whole job: how many drawings are on the
// wall, and how many of them are still waiting for the drawer's own line. Then the list, and
// one button that hides everything already finished so the work is what is left on screen.
export default function CeewRoomBench({ drawings, onSave, savingId }) {
  const [onlyMissing, setOnlyMissing] = useState(false);

  const missing = useMemo(() => drawings.filter((d) => !d.for_line).length, [drawings]);
  const shown = onlyMissing ? drawings.filter((d) => !d.for_line) : drawings;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-[#141210] pb-3">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#3a342c]">
          {drawings.length} on the wall
          <span className="mx-2 text-[#141210]/30">·</span>
          <span className={missing ? 'text-[#b3261e]' : 'text-[#1e3a2b]'}>{missing} with no line yet</span>
        </p>
        <button
          type="button"
          onClick={() => setOnlyMissing((v) => !v)}
          className={`border-2 px-2.5 py-1 font-mono text-[9.5px] font-black uppercase tracking-widest ${
            onlyMissing ? 'border-[#b3261e] bg-[#b3261e] text-[#f4efe4]' : 'border-[#141210] text-[#141210]'
          }`}
        >
          {onlyMissing ? 'Showing the gaps' : 'Show only the gaps'}
        </button>
      </div>

      <ul className="mt-3 space-y-2.5">
        {shown.map((drawing) => (
          <CeewRoomDrawing
            key={drawing.id}
            drawing={drawing}
            onSave={onSave}
            saving={savingId === drawing.id}
          />
        ))}
      </ul>

      {shown.length === 0 ? (
        <p className="mt-6 font-mono text-[12px] leading-relaxed text-[#1e3a2b]">
          Every drawing on the wall has the artist's own line on it. That is the whole job done.
        </p>
      ) : null}
    </div>
  );
}