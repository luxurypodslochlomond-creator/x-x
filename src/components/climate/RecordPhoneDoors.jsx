import React from 'react';
import { useLocation } from 'react-router-dom';
import { PHONE_NAV_ROWS } from '@/components/climate/recordFooterLinks';
import RecordNavDoor from '@/components/climate/RecordNavDoor';
import { MarkExplore } from '@/components/climate/RecordFootMarks';

const SHORT_LABELS = {
  '/TogetherChangeClimate': 'Commons',
  '/ClimateWire': 'Wire',
  '/ClimateCartoons': 'Wall',
};

export default function RecordPhoneDoors({ onOpenContents, contentsOpen }) {
  const { pathname } = useLocation();
  // ── SEVEN CELLS, AND THE MIDDLE ONE IS x = x ──────────────────────────────────
  // Brian, 9 December, on a phone: "mao [map] disappeared from too nav on mobile… x = x not
  // in middle of screen."
  //
  // He is right on both counts and they are the same fault. The Map door was taken off this
  // row on 8 December to make six cells fit, and six cells have no middle — so the one line
  // the whole record rests on, which had been standing on the centre of the glass, drifted
  // a cell to the left of it. Taking a door away did not buy room; it took the middle.
  //
  // Seven cells have a true middle, and the order the doors are written in puts the Map
  // third, which puts x = x fourth of seven: exactly the centre. Nothing had to be added and
  // nothing reordered — the door that was removed is the door that puts the mark back where
  // he asked for it on 19 November. Every name here is already the short one, so seven cells
  // in 393 pixels still hold one line each.
  const doors = PHONE_NAV_ROWS.flat();
  return (
    <nav aria-label="The record's doors" className="rec-mast-doors rec-phone-nav w-full lg:hidden">
      <div className="rec-phone-rail grid items-stretch gap-x-1" style={{ gridTemplateColumns: `repeat(${doors.length + 1}, minmax(44px, 1fr))` }}>
        {doors.map(({ label, to, what, plainCase }) => (
          <RecordNavDoor
            key={to} to={to} label={label} compactLabel={SHORT_LABELS[to]}
            what={what} plainCase={plainCase} size={26}
            active={pathname === to} className="min-w-0 !min-h-11"
          />
        ))}
        <RecordNavDoor
          to="/ClimateGuide" label="Explore" mark={MarkExplore} size={26}
          what="Every door on the record in one drawer — nothing hidden, and nothing you have to already know to find."
          asButton onClick={onOpenContents} expanded={contentsOpen}
          controls="record-contents" popup={false} active={contentsOpen}
          className="min-w-0 !min-h-11"
        />
      </div>
    </nav>
  );
}