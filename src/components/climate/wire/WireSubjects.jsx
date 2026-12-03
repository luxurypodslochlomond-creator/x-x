import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import SubjectMark from '@/components/climate/SubjectMark';
import { useClimateCategories } from '@/hooks/useClimateCategories';

// ── ONLY THE SUBJECTS THE WIRE ACTUALLY HOLDS ─────────────────────────────────
// Brian, 3 December: "you sure every subject right? shouldn't it be on the wire bro?"
//
// He was right that they should be here, and the first version overshot: it printed all
// thirty-four subjects on the record, of which the Wire holds eight. So a reader could tap a
// mark and land on an empty list, which is the worst thing a filter can do — and the rail was
// a dense grid of glyphs above the lead, which is what he photographed and called not cool.
//
// The Wire's own subjects are read from the Wire itself, in one call, so the rail can only
// offer something that has something under it. Nothing is hard-coded, so a subject Janine
// adds in the desk appears here the moment a story arrives under it.
export default function WireSubjects({ subject, onSubjectChange }) {
  const { categories } = useClimateCategories();
  const [held, setHeld] = useState(null);

  useEffect(() => {
    let live = true;
    base44.entities.ClimateNews.list({ distinct: 'category' })
      .then((r) => { if (live) setHeld((r?.items || []).filter(Boolean)); })
      // A rail that cannot be read is not a fault a reader should meet: it simply is not shown.
      .catch(() => { if (live) setHeld([]); });
    return () => { live = false; };
  }, []);

  const present = new Set(held || []);
  const doors = [
    { id: 'all', label: 'Every subject' },
    ...(categories || []).filter((c) => present.has(c.id) || c.id === subject),
  ];
  const chosen = (categories || []).find((category) => category.id === subject);

  // Nothing to narrow by, so no rail at all — one mark is not a hand.
  if (held === null || doors.length < 3) return null;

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