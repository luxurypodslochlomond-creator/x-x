import React from 'react';
import { Link } from 'react-router-dom';
import SubjectMark from '@/components/climate/SubjectMark';
import { useClimateCategories } from '@/hooks/useClimateCategories';

// ── EVERY SUBJECT, IN THE RECORD'S OWN HAND ───────────────────────────────────
// Brian, 3 December: "you sure every subject right? shouldn't it be on the wire bro?"
//
// He had found a real hole: the Wire could only be narrowed by kind and by words, so a
// reader who came for seagrass had to type it and hope. The doors were added — and then they
// were the wrong object. Thirty-four bordered buttons in a wrapping grid read as a filter
// toolbar from a dashboard, which is the one thing this record is not, and it was the single
// largest reason the page above the list felt stitched on rather than part of the book.
//
// So the Wire carries the same hand the record's own front page carries: one line of marks,
// no boxes, no labels, the chosen one marked in the record's red. Same drawings, same order,
// same list — so a subject Janine adds in the desk appears in both rooms without anybody
// editing either file, and a reader who has learned the hand on one page can read it on the
// other. The chosen subject is named in a line beneath, because a mark alone should never be
// the only place a word lives.
export default function WireSubjects({ subject, onSubjectChange }) {
  const { categories } = useClimateCategories();
  const doors = [{ id: 'all', label: 'Every subject' }, ...(categories || [])];
  const chosen = (categories || []).find((category) => category.id === subject);
  return (
    <div className="wire-subjects">
      <ul aria-label="Narrow the Wire by subject">
        {doors.map(({ id, label }) => (
          <li key={id}>
            <button
              type="button"
              className="wire-subject"
              aria-pressed={subject === id}
              data-on={subject === id ? 'true' : undefined}
              onClick={() => onSubjectChange(id)}
              title={label}
            >
              <SubjectMark subject={id} size={28} />
              <span className="sr-only">{label}</span>
            </button>
          </li>
        ))}
      </ul>
      {/* ── THE WEEK IS NOT THE RECORD ─────────────────────────────────────────────
          These two rows answer different questions and only one of them can be answered by
          news. This row says what has ARRIVED about a subject — a week of it, at most. The
          record's own contents say what it HOLDS about that subject, ever: every solution,
          crisis and action filed under it, including the ones no journalist has written
          about. A reader who picks seagrass here and finds nothing must not conclude the
          record knows nothing about seagrass — so the moment a subject is chosen, this line
          says which of the two they are reading and opens the other one. */}
      {chosen ? (
        <p className="wire-subject-elsewhere">
          This is the news on {chosen.label}.
          {' '}
          <Link to={`/ClimateSearch?q=${encodeURIComponent(chosen.label)}`}>Everything the record holds on it →</Link>
        </p>
      ) : (
        <p className="wire-subject-elsewhere">Every subject. Choose a mark to narrow the Wire.</p>
      )}
    </div>
  );
}