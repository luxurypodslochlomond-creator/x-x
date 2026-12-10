import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import RecordNavDoor from '@/components/climate/RecordNavDoor';
import { PHONE_SECTION_DOORS } from '@/components/climate/recordPhoneNavigation';

export default function RecordPhoneCommonsMenu() {
  const menuRef = useRef(null);
  const { pathname, search } = useLocation();
  const home = ['/TogetherChangeClimate', '/ClimatePlatform'].includes(pathname);
  const room = new URLSearchParams(search).get('room') || 'all';
  const selected = (home && PHONE_SECTION_DOORS.find((door) => door.room === room)) || PHONE_SECTION_DOORS[0];
  const Mark = selected.mark;
  useEffect(() => { if (menuRef.current) menuRef.current.open = false; }, [pathname, search]);
  useEffect(() => {
    const closeOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) menuRef.current.open = false;
    };
    const closeEscape = (event) => {
      if (event.key !== 'Escape' || !menuRef.current?.open) return;
      event.preventDefault();
      menuRef.current.open = false;
      menuRef.current.querySelector('summary').focus();
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeEscape);
    };
  }, []);
  const close = () => { if (menuRef.current) menuRef.current.open = false; };
  return (
    <details ref={menuRef} className="record-phone-commons-menu">
      <summary aria-label={`The Commons${home && room !== 'all' ? `, ${selected.label}` : ''}. Choose all entries, crises, solutions or actions.`}
        aria-current={home ? 'page' : undefined}
        className={`rec-art-door record-phone-commons-trigger${home ? ' rec-art-door-active' : ''}${selected.room !== 'all' ? ' record-phone-room-door' : ''}`}>
        <span className="rec-art-drawing" aria-hidden="true"><Mark size={24} /></span>
        <span className="rec-art-caption">{selected.room === 'all' ? 'Commons' : selected.label}<i className="record-phone-commons-caret" aria-hidden="true" /></span>
      </summary>
      <nav className="record-phone-room-options" aria-label="Browse the Commons">
        {PHONE_SECTION_DOORS.map(({ to, label, room: key, mark }) => (
          <RecordNavDoor key={key} to={to} label={label} mark={mark} size={24} active={home && room === key}
            className={key === 'all' ? '' : 'record-phone-room-door'} onClick={() => { close(); if (key === 'all') window.scrollTo({ top: 0, behavior: 'instant' }); }} />
        ))}
      </nav>
    </details>
  );
}