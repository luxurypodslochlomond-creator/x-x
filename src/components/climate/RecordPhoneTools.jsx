import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import RecordNavDoor from '@/components/climate/RecordNavDoor';
import { MarkExplore, MarkXEqualsX } from '@/components/climate/RecordFootMarks';
import RecordTongueDoor from '@/components/climate/RecordTongueDoor';

export default function RecordPhoneTools({ onOpenContents, contentsOpen }) {
  const { pathname } = useLocation();
  return (
    <nav className="record-phone-tools" aria-label="Language, principle and Explore">
      <div className="record-phone-language">
        <RecordTongueDoor size={22} inline solidMark />
      </div>
      <Link to="/XEqualsX" className="record-phone-mark"
        aria-label="x = x — the principle behind the record"
        aria-current={pathname === '/XEqualsX' ? 'page' : undefined}>
        <MarkXEqualsX size={30} />
      </Link>
      <RecordNavDoor asButton label="Explore" mark={MarkExplore} size={22}
        onClick={onOpenContents} expanded={contentsOpen} controls="record-contents"
        className="record-phone-explore" />
    </nav>
  );
}