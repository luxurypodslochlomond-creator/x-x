import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { wireAddress } from '@/components/climate/recordSlug';

// ── THE ENTRY'S END OF THE THREAD ─────────────────────────────────────────────
// A solution sits on the record for two years and the world reports on it, and none of that
// reporting reached the entry. Now it does: where a keeper has threaded a story to this
// entry, the entry prints it — the headline, when it happened and where, opening the story's
// own page. This is the mirror of DrawingsAbout, and the same rule holds: nothing is shown
// unless it is published, and the block prints nothing at all when there is nothing to show.
// An entry with no reporting behind it should read as an entry, not as a page with a gap.
export default function StoriesAbout({ entryId }) {
  const [stories, setStories] = useState([]);

  useEffect(() => {
    if (!entryId) return undefined;
    let live = true;
    base44.entities.ClimateNews
      .filter({ about_entry_id: entryId, status: 'published' }, { sort: '-created_date', limit: 12 })
      .then((page) => { if (live) setStories(page?.items || []); })
      .catch(() => { if (live) setStories([]); });
    return () => { live = false; };
  }, [entryId]);

  if (stories.length === 0) return null;

  return (
    <section className="mt-7 border-t-[3px] border-record-ink pt-4">
      <p className="font-record-ui text-[11px] font-extrabold uppercase tracking-[0.18em] text-record-red">
        On the Wire about this · {stories.length}
      </p>
      <ul className="mt-3">
        {stories.map((story) => (
          <li key={story.id} className="border-b border-record-ink/10 py-2.5 last:border-b-0">
            <Link
              to={wireAddress(story)}
              className="text-[15px] leading-snug text-record-ink underline decoration-record-ink/25 underline-offset-4 hover:decoration-record-ink"
              style={{ fontFamily: 'var(--font-record-reading)' }}
            >
              {story.headline}
            </Link>
            <span className="ml-2 font-record-ui text-[10px] uppercase tracking-[0.14em] text-record-ink/55">
              {[story.when_label, story.country].filter(Boolean).join(' · ')}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}