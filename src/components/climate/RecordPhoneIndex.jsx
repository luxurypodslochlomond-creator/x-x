import React from 'react';
import { useLocation } from 'react-router-dom';
import RecordNavDoor from '@/components/climate/RecordNavDoor';
import RecordPhoneCommonsMenu from '@/components/climate/RecordPhoneCommonsMenu';
import { PHONE_MAIN_DOORS } from '@/components/climate/recordPhoneNavigation';

export default function RecordPhoneIndex() {
  const { pathname } = useLocation();
  return (
    <nav aria-label="The Commons and ways to read it" className="record-phone-index">
      <RecordPhoneCommonsMenu />
      {PHONE_MAIN_DOORS.map(({ to, label }) => (
        <RecordNavDoor key={to} to={to} label={label} size={24}
          active={pathname === to} className="record-phone-index-door" />
      ))}
    </nav>
  );
}