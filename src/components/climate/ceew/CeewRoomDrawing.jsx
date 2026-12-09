import React, { useState } from 'react';
import { cartoonSlug } from '@/components/climate/cartoons/cartoonSlug';
import { RECORD_HOME } from '@/components/climate/recordAddress';

// One drawing on her bench. The address it already has, and the line only the drawer can
// give: if it is missing, that is said plainly and the field is open; if it is there, it is
// printed as theirs and not edited by anybody else without them being asked.
export default function CeewRoomDrawing({ drawing, onSave, saving }) {
  const [line, setLine] = useState(drawing.for_line || '');
  const [copied, setCopied] = useState(false);
  const address = `${RECORD_HOME}/w/${cartoonSlug(drawing)}`;
  const missing = !drawing.for_line;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <li className={`border-2 ${missing ? 'border-[#b3261e]' : 'border-[#141210]'} bg-[#f4efe4]`}>
      <div className="flex gap-3 p-2.5">
        {drawing.image_url ? (
          <img
            src={drawing.image_url}
            alt={drawing.title || drawing.artist}
            loading="lazy"
            className="h-20 w-20 flex-shrink-0 border border-[#141210]/20 object-cover"
          />
        ) : (
          <div className="h-20 w-20 flex-shrink-0 border border-[#141210]/20 bg-[#141210]/5" />
        )}
        <div className="min-w-0 flex-1">
          <p className="text-[12px] font-black leading-tight text-[#141210]">
            {drawing.title || 'Untitled'}
          </p>
          <p className="text-[11px] font-mono text-[#3a342c]">{drawing.artist}</p>
          {drawing.origin ? (
            <p className="mt-0.5 truncate text-[10px] font-mono text-[#5a5246]">{drawing.origin}</p>
          ) : null}
          <button
            type="button"
            onClick={copy}
            className="mt-1.5 truncate text-left text-[10px] font-mono text-[#1e3a2b] underline decoration-dotted"
          >
            {copied ? 'Address copied' : address}
          </button>
        </div>
      </div>

      {missing ? (
        <div className="border-t-2 border-[#b3261e] px-2.5 py-2.5">
          <label htmlFor={`line-${drawing.id}`} className="block text-[9.5px] font-black font-mono uppercase tracking-widest text-[#b3261e]">
            No line from the artist yet
          </label>
          <textarea
            id={`line-${drawing.id}`}
            value={line}
            onChange={(e) => setLine(e.target.value)}
            rows={2}
            maxLength={300}
            placeholder="What the drawing is for, in their own words — quoted, never corrected."
            className="mt-1 w-full resize-none border border-[#141210]/40 bg-transparent px-2 py-1.5 text-[11.5px] font-mono leading-relaxed text-[#141210] outline-none focus:border-[#141210]"
          />
          <button
            type="button"
            disabled={saving || !line.trim()}
            onClick={() => onSave(drawing.id, 'for_line', line)}
            className="mt-1.5 border-2 border-[#141210] px-2.5 py-1 text-[9.5px] font-black font-mono uppercase tracking-widest text-[#141210] disabled:opacity-40"
          >
            {saving ? 'Saving…' : 'Put it on the wall'}
          </button>
        </div>
      ) : (
        <p className="border-t border-[#141210]/15 px-2.5 py-2 text-[11px] font-mono leading-relaxed text-[#3a342c]">
          <span className="text-[9px] font-black uppercase tracking-widest text-[#5a5246]">Their words · </span>
          “{drawing.for_line}”
        </p>
      )}
    </li>
  );
}