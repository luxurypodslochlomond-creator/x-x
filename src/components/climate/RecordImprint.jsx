import React from 'react';
import { useLocation } from 'react-router-dom';
import { PHONE_NAV_ROWS } from '@/components/climate/recordFooterLinks';
import LanguageStatus from '@/components/climate/LanguageStatus';
import RecordNavDoor from '@/components/climate/RecordNavDoor';
import { MarkExplore } from '@/components/climate/RecordFootMarks';
import RecordDeskDoors from '@/components/climate/RecordDeskDoors';
import '@/components/climate/record-navigator.css';

// ── BACK TO ONE ROW, BECAUSE TEN DOORS WAS A WALL OF SMALL WORDS ──────────────
// Brian, 1 December, holding it: "check the top nav now it's crazy too many haha".
//
// Two rows of five had been built door by door, and every door had a good reason: Method
// and Founder because a sceptic checks them first, Seals because it is the other half of
// what can be checked, Doors because a room nobody is offered is a room nobody enters. All
// of those reasons still hold. Together they made a masthead taller than the headline
// under it, which is the one thing a masthead must never be.
//
// So the phone carries one row of five: what is on the record, what changed, x = x, the
// drawings, and the index. The marks come back up to twenty-six, because the row has the
// room again, and the header loses a whole line. Everything that came off is one tap away
// in the sheet — none of it was ever only here.
const ROW_1_CELL = 'min-w-0 !min-h-11';
const ROW_SIZE = [26];

export default function RecordImprint({ onOpenContents, contentsOpen }) {
  const { pathname } = useLocation();
  return (
    <div className="flex flex-col pb-1 lg:pb-2">
      <RecordDeskDoors onOpenContents={onOpenContents} contentsOpen={contentsOpen} />
      <nav aria-label="The record's doors" className="rec-mast-doors w-full lg:hidden">
        {PHONE_NAV_ROWS.map((tier, index) => {
          const last = index === PHONE_NAV_ROWS.length - 1;
          const cell = ROW_1_CELL;
          return (
            <div
              key={index}
              className="rec-mast-row rec-mast-row-1 grid items-stretch gap-x-1"
              style={{ gridTemplateColumns: `repeat(${tier.length + (last ? 1 : 0)}, minmax(0, 1fr))` }}
            >
              {tier.map(({ label, to, what, plainCase }) => (
                <RecordNavDoor
                  key={to}
                  to={to}
                  label={label}
                  plainCase={plainCase}
                  what={what}
                  size={ROW_SIZE[index] || ROW_SIZE[0]}
                  active={pathname === to}
                  className={cell}
                />
              ))}

              {/* The index of everything else, at the end of the last row, where a reader
                  looks once the ways in have not answered them. Not a door: it opens the
                  sheet. */}
              {last && (
                <RecordNavDoor
                  to="/ClimateGuide"
                  label="Explore"
                  what="Every door on the record in one drawer — nothing hidden, and nothing you have to already know to find."
                  mark={MarkExplore}
                  size={ROW_SIZE[0]}
                  asButton
                  onClick={onOpenContents}
                  expanded={contentsOpen}
                  controls="record-contents"
                  popup={false}
                  active={contentsOpen}
                  className={cell}
                />
              )}
            </div>
          );
        })}
      </nav>
      {/* ── AND NO SIGNATURE UNDER THE DOORS ─────────────────────────────────────
          A faint grey "Base 1" used to be ruled in under the middle of the second row, where
          a printer signs a sheet. Brian, 19 November: "there a line says BASE 1 in grey faint
          underneath music can you remove please bro." It went, and nothing replaced it: the
          machine is named where naming it means something — the foot, the method page — and a
          grey line under the music door was a name nobody had asked for sitting in the one
          place on the masthead that should be quiet. The BASE 1 door itself is untouched: it
          still stands in the middle of the top row, which is where a reader can use it. */}
      <LanguageStatus />
    </div>
  );
}