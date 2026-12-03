import React from 'react';
import { Link } from 'react-router-dom';
import { BalloonStar } from '@/components/climate/cartoons/CartoonInkIcons';
import { cartoonSlug } from '@/components/climate/cartoons/cartoonSlug';
import { useDrawingsForEntry } from '@/components/climate/cartoons/useDrawingForEntry';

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
// ── AND NOT JUST ONE ─────────────────────────────────────────────────────────
// Brian, 3 December: "are we missing something here with coolasfuck cartoons and not just
// one?" Yes. The entry's first drawing was already its face at the top of the page, but
// every drawing after it was printed as a pair of thumbnails two inches wide in a two-column
// grid, under a grey label — thirty hands answering one crisis, shown as a contact sheet
// nobody would stop to read. A drawing is the best picture this record can give an entry, so
// the ones that follow the first are shown as pictures: one to a column on a phone, three
// across on a desk, each with its own name and the hand that made it, opening its own page.
//
// Brian, 3 December, again: "or more than one?" The count is the point, so it is set at the
// top of the block in the record's own red rather than buried in a grey label, and the
// sentence about how many hands and how many countries drew about this one entry is printed
// at reading size — because that sentence is the record's argument, and a thumbnail grid
// with eleven-pixel captions was making it quietly.
//
// The drawings come from the hook the entry's own picture reads, so the whole page asks for
// them once rather than twice, and this block can never disagree with the picture above it
// about how many there are.
//
// The block prints nothing at all when there are no drawings — no heading, no empty state,
// no invitation. A crisis that nobody has drawn yet should read as a crisis, not as a page
// with a gap in it.
const COUNT_WORD = { 2: 'Two', 3: 'Three', 4: 'Four', 5: 'Five', 6: 'Six', 7: 'Seven', 8: 'Eight' };

export default function DrawingsAbout({ entryId }) {
  const drawings = useDrawingsForEntry(entryId);

  if (!drawings || drawings.length === 0) return null;

  // The first drawing is already the entry's own picture, printed at the top of the page and
  // credited under the text. It is not repeated here: a page that shows the same drawing
  // twice is telling a reader there are two.
  const lead = drawings[0];
  const rest = drawings.slice(1);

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
  const many = hands.size > 1
    ? `${COUNT_WORD[hands.size] || hands.size} hands${places.size > 1 ? `, in ${COUNT_WORD[places.size] || places.size} countries,` : ''} drew about this one entry — the same thing, seen from where each of them stands.`
    : null;

  return (
    <section className="mt-7 border-t-[3px] border-record-ink pt-4">
      <p className="font-record-ui text-[11px] font-extrabold uppercase tracking-[0.18em] text-record-red">
        <span style={{ display: 'inline-block', verticalAlign: '-0.28em', marginRight: '.4rem' }}><BalloonStar size={18} /></span>
        Drawn about this · {drawings.length}
      </p>

      {many && (
        <p className="mt-2.5 max-w-[54ch] text-[15px] leading-[1.55] text-record-ink/85" style={{ fontFamily: 'var(--font-record-reading)' }}>
          {many}
        </p>
      )}

      {rest.length === 0 ? (
        <p className="mt-2 max-w-[54ch] text-[14px] leading-relaxed text-record-ink/80" style={{ fontFamily: 'var(--font-record-reading)' }}>
          {lead.artist_name}
          {lead.country ? `, in ${lead.country},` : ''} drew the picture at the top of this page.{' '}
          <Link to={`/w/${cartoonSlug(lead)}`} className="font-semibold text-record-red underline underline-offset-4">
            See it on its own
          </Link>
        </p>
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((drawing) => (
            <Link
              key={drawing.id}
              to={`/w/${cartoonSlug(drawing)}`}
              className="block border-2 border-record-ink bg-record-paper transition-colors hover:border-record-red"
            >
              <img
                src={drawing.image_url}
                alt={drawing.title || `A drawing by ${drawing.artist_name}`}
                loading="lazy"
                className="block aspect-[4/3] w-full border-b-2 border-record-ink bg-record-bone object-contain"
              />
              {/* The drawing's own name, then the hand and the country it came from. A card
                  that names only the artist asks a reader to open it to find out what it is
                  about, which is the one thing a picture on an entry page should not do. */}
              <p className="px-3 py-2.5 text-[13px] leading-snug">
                <span className="block font-record-ui font-bold text-record-ink">{drawing.title || drawing.artist_name}</span>
                <span className="mt-0.5 block text-record-muted">
                  {drawing.title ? drawing.artist_name : ''}
                  {drawing.country ? `${drawing.title ? ' · ' : ''}${drawing.country}` : ''}
                </span>
              </p>
            </Link>
          ))}
        </div>
      )}

      <Link
        to="/ClimateCartoons"
        className="mt-4 inline-block border-b border-record-red/60 text-[12px] font-record-ui font-bold uppercase tracking-[0.14em] text-record-red transition-colors hover:text-record-ink"
      >
        The room of cartoons →
      </Link>
    </section>
  );
}