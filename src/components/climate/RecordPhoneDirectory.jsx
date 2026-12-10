import React from 'react';
import { useLocation } from 'react-router-dom';
import { CONTENT_GROUPS } from '@/components/climate/recordFooterLinks';
import RecordNavDoor from '@/components/climate/RecordNavDoor';
import { MarkHost } from '@/components/climate/RecordFootMarks';
import { useRecordCapacity } from '@/components/climate/useKeeper';

// Reuse the public doors and wording, ordered for a phone rather than by old shelves.
const byPath = new Map(CONTENT_GROUPS.flatMap(({ doors }) => doors).filter(Boolean).map((door) => [door.to, door]));
const contents = [
  { title: 'The record', paths: ['/ClimateFounder', '/WhatWeBuilt', '/ClimateBrief', '/ClimateMethod', '/ClimateForReview', '/ClimateSeals', '/ExtractionProofCovenant', '/ClimateLedger'] },
  { title: 'Take part', paths: ['/ClimateAdding', '/ClimateFellows', '/ClimateRoll', '/ClimateHost'] },
  { title: 'More', paths: ['/ClimateGame', '/ClimateMusic', '/ClimateTerms', '/ClimatePrivacy'] },
].map(({ title, paths }) => ({ title, doors: paths.map((path) => byPath.get(path)).filter(Boolean) }));

export default function RecordPhoneDirectory({ onNavigate }) {
  const { pathname } = useLocation();
  const { isKeeper, isChecker } = useRecordCapacity();
  const groups = isKeeper || isChecker ? [...contents, {
    title: 'Yours',
    doors: [{ to: '/CustodianRoom', label: isKeeper ? 'Custodians’ room' : 'Checkers’ room', mark: MarkHost }],
  }] : contents;
  return (
    <nav className="record-phone-directory" aria-label="More of the record">
      {groups.map(({ title, doors }) => (
        <section key={title} aria-label={title}>
          <h2>{title}</h2>
          <div className="record-phone-directory-grid">
            {doors.map(({ to, label, what, mark }) => (
              <RecordNavDoor key={to} to={to} label={label} what={what} mark={mark}
                size={22} active={pathname === to} onClick={onNavigate} />
            ))}
          </div>
        </section>
      ))}
    </nav>
  );
}