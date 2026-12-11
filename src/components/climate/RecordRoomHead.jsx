import React from 'react';

// ── THE NAME OF THE ROOM, IN THE RECORD'S OWN GRAMMAR ────────────────────────
// Brian, 11 December: "how do we bring it all coolasfuck together so no jumpy from page…
// unified design." The honest answer is that the record already has one grammar and a few
// rooms do not wear it. Every band on every page opens the same way: a 3px ink rule across
// the full width, the name standing on it in the record's red, and one line under it at the
// same measure. The front page, the wire and the wall all speak it. The search room opened
// with a poster and a box and never said its own name in that voice, which is exactly why
// walking into it felt like leaving the book.
//
// So this is the grammar, extracted once instead of copied: the rule, the name, one line.
// A room that has its own poster puts this under it; a room that has nothing puts it first.
// Nothing here is new design — it is the same stroke, the same red and the same measure the
// record has used since it was built, so a reader never has to learn a second page.
export default function RecordRoomHead({ title, line, marker, className = '' }) {
  return (
    <div className={`border-t-[3px] border-record-ink pt-4 ${className}`}>
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-heading text-[24px] font-bold uppercase leading-tight text-record-red lg:text-[30px]">
          {title}
        </h2>
        {marker && (
          <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-record-muted">{marker}</span>
        )}
      </div>
      {line && <p className="mt-2 max-w-[52ch] font-body text-[14.5px] leading-relaxed text-record-ink/85">{line}</p>}
    </div>
  );
}