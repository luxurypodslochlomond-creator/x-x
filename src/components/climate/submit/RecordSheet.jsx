import React from 'react';
import { createPortal } from 'react-dom';
import useContributionSheet from '@/components/climate/submit/useContributionSheet';
import '@/components/climate/submit/contribution-form.css';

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
export default function RecordSheet({ children, tone = '', style, onClose, resetKey, ...rest }) {
  const panel = useContributionSheet(onClose, resetKey);
  return createPortal(
    <div className="record-contribution" style={style} {...rest}>
      <div aria-hidden="true" className="record-veil" />
      <div ref={panel} role="dialog" aria-modal="true" aria-labelledby="contribution-title" tabIndex={-1} className={`record-sheet ${tone}`}>
        {children}
      </div>
    </div>,
    document.body,
  );
}