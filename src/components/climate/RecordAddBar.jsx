import React from 'react';

// ── THE WAY IN, UNDER THE THUMB ───────────────────────────────────────────────
// Brian, 12 December: "finding it hard to add crisis etc on mobile bro, difficult to find
// bro and not coolasfuck looking."
//
// He is right, and the cause is structural rather than cosmetic. The plate that asks the
// world for its crises sits IN the page, so it can only be found while a reader happens to
// be scrolled past it — and a person who has just seen something in the street should never
// have to hunt for the place to say so. On a phone, the record's front door must not be
// something you scroll to.
//
// So on a phone the door leaves the page and sits on the glass: one slab, the record's
// yellow on its ink, at the foot of the screen, never scrolled away and never out of reach
// of a thumb. It opens the one form at its first question — what is this? — rather than
// guessing a room on the person's behalf. The in-page band stays for a desk and is hidden
// on a phone, so there are never two ways in on one screen, which is the thing Brian called
// "duplicate places" on 30 November.
export default function RecordAddBar({ onAdd }) {
  return (
    <>
      {/* The slab is fixed, so it would otherwise lie on top of the rule that closes the
          page. This holds its height in the flow instead of padding the page. */}
      <div aria-hidden="true" className="h-[74px] lg:hidden" />
      <div className="record-add-bar fixed inset-x-0 bottom-0 z-40 bg-record-ink px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 lg:hidden">
        <button
          type="button"
          onClick={() => onAdd(null)}
          className="flex min-h-[54px] w-full items-center justify-center gap-2 bg-record-signal px-3 text-record-ink active:bg-record-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-record-paper"
        >
          <span aria-hidden="true" className="font-mono text-[19px] font-black leading-none">+</span>
          <span className="font-mono text-[12px] font-black uppercase tracking-[0.12em]">Add to the record</span>
        </button>
      </div>
    </>
  );
}