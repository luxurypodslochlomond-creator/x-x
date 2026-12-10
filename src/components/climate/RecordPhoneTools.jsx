import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import RecordNavDoor from '@/components/climate/RecordNavDoor';
import { MarkExplore, MarkRecord, MarkXEqualsX } from '@/components/climate/RecordFootMarks';

export default function RecordPhoneTools({ onOpenContents, contentsOpen }) {
  const { pathname } = useLocation();
  return (
    <nav className="record-phone-tools" aria-label="Home, principle and Explore">
      <RecordNavDoor to="/TogetherChangeClimate?room=all" label="Commons"
        what="The front page, with every room open" mark={MarkRecord} size={26}
        active={pathname === '/TogetherChangeClimate' || pathname === '/ClimatePlatform'}
        onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}
        className="record-phone-home" />
      <Link to="/XEqualsX" className="record-phone-mark"
        aria-label="x = x — the principle behind the record"
        aria-current={pathname === '/XEqualsX' ? 'page' : undefined}>
        <MarkXEqualsX size={34} />
      </Link>
      <RecordNavDoor asButton label="Explore" mark={MarkExplore} size={26}
        onClick={onOpenContents} expanded={contentsOpen} controls="record-contents"
        className="record-phone-explore" />
    </nav>
  );
}