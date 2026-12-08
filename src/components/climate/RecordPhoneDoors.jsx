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
  // ── SIX CELLS, WHICH IS WHAT THIS RAIL WAS DRAWN FOR ──────────────────────────
  // Brian, 8 December, on a phone: "nav looks out bro." Seven cells in 393 pixels gives
  // each one fifty-two, and the longer door names broke over two lines, so the rail came
  // out ragged under a band that is ruled to the pixel everywhere else. The rail was
  // designed as five doors and Explore — one row, six doors, which is the number a thumb
  // can hold and the number that keeps every name on one line. The map was added to it
  // later and is the one door here that is also reached from the entries themselves, so it
  // steps off the phone's row and keeps its place in Explore, on a desk, and on the record's
  // own foot. Nothing is deleted: the door is where it was, one tap further in.
  const doors = PHONE_NAV_ROWS.flat().filter((door) => door.to !== '/ClimateMap');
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