import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { entryAddress } from '@/components/climate/recordSlug';
import useKeeper from '@/components/climate/useKeeper';
import TieStoryToEntry from '@/components/climate/wire/TieStoryToEntry';

// ── THE STORY'S END OF THE THREAD ─────────────────────────────────────────────
// A reader on a story can open the entry it is about — the solution the story is reporting
// on, the crisis it is describing. A keeper can make that thread here, while reading, which
// is where the judgement actually happens. The public line prints nothing until a keeper has
// said it, so a story never claims to be about something the record has not agreed to.
const DOOR = { climate_crisis: 'The crisis', solution: 'The solution', action: 'The action' };

export default function StoryAboutLine({ entry, onChanged }) {
  const isKeeper = useKeeper();
  const [tying, setTying] = useState(false);
  const linked = entry?.about_entry_id;

  if (!linked && !isKeeper) return null;

  return (
    <section className="mt-6 border-t border-record-ink/20 pt-4">
      {linked && (
        <p className="font-record-ui text-[11px] uppercase tracking-[0.16em] text-record-ink/60">
          {DOOR[entry.about_entry_type] || 'The entry'} behind this story
        </p>
      )}
      {linked && (
        <Link
          to={entryAddress({ title: entry.about_entry_title })}
          className="mt-1 inline-block text-[16px] leading-snug text-record-ink underline decoration-record-ink/30 underline-offset-4 hover:decoration-record-ink"
          style={{ fontFamily: 'var(--font-record-reading)' }}
        >
          {entry.about_entry_title} →
        </Link>
      )}

      {isKeeper && !tying && (
        <button
          type="button"
          onClick={() => setTying(true)}
          className="mt-2 block font-record-ui text-[10px] font-black uppercase tracking-[0.14em] text-record-red underline decoration-record-red/40 underline-offset-4"
        >
          {linked ? 'Change the entry this is about' : 'Tie this story to an entry'}
        </button>
      )}

      {isKeeper && tying && (
        <TieStoryToEntry
          storyId={entry.id}
          current={linked}
          onTied={(data) => {
            onChanged?.(data);
            setTying(false);
          }}
        />
      )}
    </section>
  );
}