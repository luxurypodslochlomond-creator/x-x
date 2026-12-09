import React from 'react';
import { Link } from 'react-router-dom';

const DOORS = [
  { to: '/check', label: 'Check this record', line: 'Anyone can look. No invitation.' },
  { to: '/witness', label: 'Help check sources', line: 'Volunteer as a checker.' },
];

export default function RecordCheckDoors({ onNavigate }) {
  return (
    <nav aria-label="Check us or help check sources" className="mb-3 grid shrink-0 grid-cols-2 gap-4 border-b border-record-mark/30 pb-3 text-record-ink">
      {DOORS.map(({ to, label, line }) => (
        <Link key={to} to={to} onClick={onNavigate} className="flex min-h-14 flex-col justify-center gap-1 py-1 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-record-mark">
          <span className="font-body text-sm font-semibold leading-tight">{label} <span aria-hidden="true">→</span></span>
          <span className="font-body text-xs leading-snug text-record-muted">{line}</span>
        </Link>
      ))}
    </nav>
  );
}