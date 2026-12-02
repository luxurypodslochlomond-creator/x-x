import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { BalloonStar } from '@/components/climate/cartoons/CartoonInkIcons';
import { cartoonSlug } from '@/components/climate/cartoons/cartoonSlug';

// ── THE OTHER END OF THE LINK ─────────────────────────────────────────────────
// Brian, 18 November: "can be linked to climate crises entries and platform bro". This is
// the entry's end of it. Where a drawing was offered about this entry, the entry shows it:
// the entry gets a face, and a reader who has just read what is happening can see what
// somebody drew about it. Nothing is shown unless a keeper has put the drawing on the wall,
// so this can never become a back door onto unpublished work.
//
// It was printed for crises alone, which left half the join missing: a solution that had been
// drawn about showed nothing, so the join only worked in the direction of the wall. It now
// prints for every kind of entry, and each drawing opens its own page rather than the room.
//
// The block prints nothing at all when there are no drawings — no heading, no empty state,
// no invitation. A crisis that nobody has drawn yet should read as a crisis, not as a page
// with a gap in it.
export default function DrawingsAbout({ entryId }) {
  const [drawings, setDrawings] = useState(null);

  useEffect(() => {
    let cancelled = false;
    base44.entities.ClimateCartoon
      .filter({ crisis_id: entryId, status: 'published' }, { sort: '-created_date', limit: 12 })
      .then((page) => { if (!cancelled) setDrawings(page?.items || []); })
      .catch(() => { if (!cancelled) setDrawings([]); });
    return () => { cancelled = true; };
  }, [entryId]);

  if (!drawings || drawings.length === 0) return null;

  // ── MORE THAN ONE HAND ON THE SAME ENTRY ─────────────────────────────────────
  // Brian, 2 December: "what if more than one artist drew about this bro — be good to have
  // more, so you can see artists all over the world talking the same language through their
  // art." The record already holds one such pair — Gado in Kenya and Saniya Paliwal in India,
  // both drawing about the same entry — and the block was printing them as two cards in a row
  // with nothing saying that this is what they are: two people, in two countries, answering
  // the same thing. That is the sentence worth printing, and it is counted from the drawings
  // themselves, never written by hand, so it stays true as the wall grows.
  const hands = new Set(drawings.map((d) => (d.artist_name || '').trim().toLowerCase()).filter(Boolean));
  const places = new Set(drawings.map((d) => (d.country || '').trim()).filter(Boolean));
  const COUNT_WORD = { 2: 'Two', 3: 'Three', 4: 'Four', 5: 'Five', 6: 'Six', 7: 'Seven', 8: 'Eight' };
  const many = hands.size > 1
    ? `${COUNT_WORD[hands.size] || hands.size} hands${places.size > 1 ? `, in ${COUNT_WORD[places.size] || places.size} countries,` : ''} drew about this one entry — the same thing, seen from where each of them stands.`
    : null;

  return (
    <section className="mt-6 border-t-2 border-[#141210] pt-4">
      <p className="font-mono text-[10px] font-black uppercase tracking-[0.14em] text-[#6b6258]">
        <span style={{ display: 'inline-block', verticalAlign: '-0.28em', marginRight: '.4rem' }}><BalloonStar size={17} /></span>
        Drawn about this · {drawings.length}
      </p>
      {many && (
        <p className="mt-2 max-w-[52ch] text-[13px] leading-snug text-[#3a342c]" style={{ fontFamily: 'var(--font-reading)' }}>
          {many}
        </p>
      )}
      <div className="mt-3 grid grid-cols-2 gap-3">
        {drawings.map((drawing) => (
          <Link
            key={drawing.id}
            to={`/w/${cartoonSlug(drawing)}`}
            className="block border-2 border-[#141210] bg-[#f7f1e5]"
          >
            <img
              src={drawing.image_url}
              alt={drawing.title || `A drawing by ${drawing.artist_name}`}
              loading="lazy"
              className="block aspect-[4/3] w-full bg-[#efe7d6] object-contain"
            />
            {/* The drawing's own name, then the hand. A card that names only the artist
                asks a reader to open it to find out what it is about, which is the one
                thing a picture on an entry page should not do. */}
            <p className="border-t border-[#141210]/20 px-2 py-1.5 text-[11px] leading-tight">
              <span className="block font-bold">{drawing.title || drawing.artist_name}</span>
              {drawing.title && <span className="block">{drawing.artist_name}</span>}
            </p>
          </Link>
        ))}
      </div>
      <Link
        to="/ClimateCartoons"
        className="mt-3 inline-block text-[12px] font-semibold underline decoration-2 underline-offset-2"
      >
        The room of cartoons
      </Link>
    </section>
  );
}