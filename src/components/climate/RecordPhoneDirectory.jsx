import React from 'react';
import { useLocation } from 'react-router-dom';
import { CONTENT_GROUPS, PHONE_NAV_ROWS } from '@/components/climate/recordFooterLinks';
import RecordNavDoor from '@/components/climate/RecordNavDoor';
import { MarkHost } from '@/components/climate/RecordFootMarks';
import { useRecordCapacity } from '@/components/climate/useKeeper';

// Use the public contents, not the separate glossary of drawings.
// Masthead destinations stay on the masthead; the guide has its own sheet footer.
const masthead = new Set(PHONE_NAV_ROWS.flat().map(({ to }) => to));
const contents = CONTENT_GROUPS.map(({ title, doors }) => ({
  title,
  doors: doors.filter((door) => door?.to && !masthead.has(door.to) && door.to !== '/ClimateGuide'),
})).filter(({ doors }) => doors.length);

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
                size={26} active={pathname === to} onClick={onNavigate} />
            ))}
          </div>
        </section>
      ))}
    </nav>
  );
}