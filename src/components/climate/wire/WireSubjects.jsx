import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import SubjectMark from '@/components/climate/SubjectMark';
import { useClimateCategories } from '@/hooks/useClimateCategories';

// ── THE WHOLE HAND, ON THE WIRE TOO ───────────────────────────────────────────
// Brian, 3 December: "all subjects should be on the wire… the every subject on the top of
// the commons page really feel right where they are."
//
// The first version here printed only the subjects the Wire happened to be holding — eight
// marks out of thirty-three. It was cautious for a fair reason, since a filter that opens onto
// nothing is the worst thing a filter can do, and it was wrong for a better one: a hand with
// eight of its fingers drawn is not the record's hand. A reader cannot tell whether seagrass is
// absent because nobody has written about it this month or because the record never drew it.
//
// So every subject stands here, in the record's own order, exactly as on the front page. The
// ones the Wire is not holding are drawn in the quiet ink rather than hidden: present, and
// honestly empty. Choosing one says so in words, and opens what the record does hold on it.
export default function WireSubjects({ subject, onSubjectChange }) {
  const { categories } = useClimateCategories();
  const [counts, setCounts] = useState(null);

  useEffect(() => {
    let live = true;
    // One read of the Wire as it stands, so every mark knows its own count without a call per
    // subject. The record's own list is the hand; this only says what is behind each finger.
    base44.entities.ClimateNews.filter({ status: 'published' }, { sort: '-when_date', limit: 500 })
      .then((page) => {
        if (!live) return;
        const rows = page?.items || page || [];
        const tally = {};
        for (const row of rows) {
          if (row.category) tally[row.category] = (tally[row.category] || 0) + 1;
        }
        setCounts(tally);
      })
      // A rail that cannot be counted is not a fault a reader should meet: it is simply drawn
      // whole and unnumbered, and the Wire itself still says what it holds.
      .catch(() => { if (live) setCounts({}); });
    return () => { live = false; };
  }, []);

  const doors = [{ id: 'all', label: 'Every subject' }, ...(categories || [])];
  const chosen = (categories || []).find((category) => category.id === subject);
  const under = chosen ? (counts?.[chosen.id] || 0) : 0;

  // Nothing to choose between is not a hand: until the record's own list has arrived, no rail.
  if (doors.length < 3) return null;

  return (
    <div className="wire-subjects">
      <ul aria-label="Narrow the Wire by subject">
        {doors.map(({ id, label }) => {
          const held = counts ? (counts[id] || 0) : null;
          return (
            <li key={id}>
              <button
                type="button"
                className="wire-subject"
                aria-pressed={subject === id}
                data-on={subject === id ? 'true' : undefined}
                data-empty={held === 0 ? 'true' : undefined}
                onClick={() => onSubjectChange(id)}
                title={held === null ? label : `${label} — ${held} ${held === 1 ? 'update' : 'updates'} on the Wire`}
              >
                <SubjectMark subject={id} size={28} />
                <span className="sr-only">{label}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {/* ── THE WEEK IS NOT THE RECORD ─────────────────────────────────────────────
          These two rows answer different questions and only one of them can be answered by
          news. This row says what has ARRIVED about a subject — a week of it, at most. The
          record's own contents say what it HOLDS about that subject, ever: every solution,
          crisis and action filed under it, including the ones no journalist has written
          about. A reader who picks seagrass here and finds nothing must not conclude the
          record knows nothing about seagrass — so the moment a subject is chosen, this line
          says which of the two they are reading and opens the other one. */}
      {!chosen ? (
        <p className="wire-subject-elsewhere">Every subject. Choose a mark to narrow the Wire.</p>
      ) : under > 0 ? (
        <p className="wire-subject-elsewhere">
          This is the news on {chosen.label}.{' '}
          <Link to={`/ClimateSearch?q=${encodeURIComponent(chosen.label)}`}>Everything the record holds on it →</Link>
        </p>
      ) : (
        <p className="wire-subject-elsewhere">
          Nothing has come in about {chosen.label} yet — the Wire only carries what somebody has
          reported. The record's own reading of it is still here:{' '}
          <Link to={`/ClimateSearch?q=${encodeURIComponent(chosen.label)}`}>everything on {chosen.label} →</Link>
        </p>
      )}
    </div>
  );
}