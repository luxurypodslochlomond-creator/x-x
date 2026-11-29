import React from 'react';

/* ── ONE SHEET, EVERY DOOR THAT ASKS FOR SOMETHING ────────────────────────────────
   The record has two doors that ask a person for something — the record's own form and
   the Wire's. Both are one sheet now, defined once, so they cannot drift apart.

   Brian, 29 November, mid-walkthrough: tapping "add one" "gets on to second page… doesn't
   feel right". He was describing a page swap in everything but name: the record vanished
   and a whole new screen took its place, so somebody reading the wall lost the wall.

   So on a phone it rises over the page it belongs to — the record still standing behind
   it, dimmed and out of reach, the sheet's own edge a hard ink rule with the signal line
   under it — and the reader's place is kept by the scroll lock the caller already holds,
   so closing puts them back on the line they were reading. On a desk it is the full page
   it always was: a sheet on a wide screen is a postage stamp, and nothing there was ever
   the problem. */
export default function RecordSheet({ children, tone = 'bg-[#efe7d6]', style, ...rest }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:block" style={style} {...rest}>
      <style>{`
        @keyframes recordSheetUp { from { transform: translateY(20px); opacity: 0 } to { transform: translateY(0); opacity: 1 } }
        @keyframes recordVeilIn { from { opacity: 0 } to { opacity: 1 } }
        .record-sheet { animation: recordSheetUp 260ms cubic-bezier(0.22, 0.9, 0.24, 1) both }
        .record-veil { animation: recordVeilIn 200ms ease-out both }
        /* Older phones that do not know dvh still get a sheet with a scrolling inside. */
        @media (max-width: 639px) { .record-sheet { max-height: 93vh; max-height: 93dvh } }
        @media (prefers-reduced-motion: reduce) { .record-sheet, .record-veil { animation: none !important } }
      `}</style>
      <div aria-hidden="true" className="record-veil sm:hidden absolute inset-0 bg-[#141210]/55" />
      <div className={`record-sheet relative w-full overflow-y-auto overscroll-contain ${tone} border-t-[3px] border-[#141210] shadow-[0_-16px_38px_rgba(20,18,16,0.32)] sm:border-0 sm:shadow-none sm:h-full`}>
        <div aria-hidden="true" className="record-kind-sheetline sm:hidden h-[2px] bg-[#b3261e]" />
        {children}
      </div>
    </div>
  );
}