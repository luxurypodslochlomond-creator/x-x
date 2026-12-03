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