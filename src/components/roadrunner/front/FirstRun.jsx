import React from 'react';
import { Link } from 'react-router-dom';
import { LoadMark, TicketMark, UnitMark, WayMark } from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE FIRST VISIT IS NOT A READING, IT IS A START ──────────────────────────
// Brian, 29 December: "it's not useful either". He was looking at a large instrument
// showing three dashes — a dial reading nothing, above a line saying there is nothing to
// read. That is a page built for a man who already has a book, opened by a man who has
// none, and it gives him no way in but a small circle in the middle of it.
//
// So the instrument is kept for when there is something to read, and a man's first visit
// gets the three things that actually make a book: a load coming in, the money that
// follows it, and the wagon it is carried on. Each is a door he can open now, drawn in
// the same hand as the rail above it. Nothing is claimed about his work, because he has
// not entered any yet — the page asks him for the first thing instead of reading nothing
// back to him.
const DOORS = [
  { key: 'job', to: '/roadrunner/jobs', Mark: LoadMark, label: 'Take in a job', gloss: 'one load, in and out' },
  { key: 'invoice', to: '/roadrunner/book', Mark: TicketMark, label: 'Raise an invoice', gloss: 'priced from the jobs you drove' },
  { key: 'fleet', to: '/roadrunner/trucks', Mark: UnitMark, label: 'Add a wagon', gloss: 'and the driver who runs it' },
];

export default function FirstRun() {
  const { t } = useRoadrunnerLanguage();
  return (
    <div className="rr-record-first">
      <p className="rr-record-first-line">{t('Nothing on this phone yet. Three things make it a book:')}</p>
      <ol className="rr-record-first-doors">
        {DOORS.map(({ key, to, Mark, label, gloss }) => (
          <li key={key}>
            <Link to={to}>
              <span className="rr-record-first-mark"><Mark size={24} tone="currentColor" /></span>
              <span className="rr-record-first-words">
                <strong>{t(label)}</strong>
                <span>{t(gloss)}</span>
              </span>
              <span className="rr-record-first-way"><WayMark size={18} tone="currentColor" /></span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}