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
  // ── AWAY FROM THE COMMONS, THE WORD TAKES YOU THERE ──────────────────────────
  // Brian, 10 December: "can't click commons in nav it doesn't go… see it when land but
  // navigate away can't get to commons again?" He is right, and the trap was made of a good
  // idea. This door opens the four rooms as a list, which is exactly what a reader wants while
  // standing on the Commons — and exactly what they do not want while standing on the Wire, the
  // map or the wall, where tapping "Commons" unfolded four more room names and took them
  // nowhere. The one word that should always bring a reader home was the one word that did not.
  // Away from the Commons it is a plain door now, and it goes home. On the Commons it keeps
  // the list, because that is the only place the list means anything.
  if (!home) {
    return <RecordNavDoor to="/TogetherChangeClimate?room=all" label="Commons" size={24} className="record-phone-commons-trigger" />;
  }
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