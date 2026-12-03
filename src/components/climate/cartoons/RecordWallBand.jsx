import React from 'react';
import { Link } from 'react-router-dom';
import RecordSectionHeading from '@/components/climate/RecordSectionHeading';
import { cartoonSlug } from '@/components/climate/cartoons/cartoonSlug';
import useCartoonWall from '@/components/climate/cartoons/useCartoonWall';

// ── THE WALL, ON THE RECORD'S OWN FRONT DOOR ───────────────────────────────────
// Brian, 3 December, before publishing: "cartoons not mapped coolasfuck bro in places."
// He was right, and the place that mattered was the front page. Every other room was on
// it — crises, solutions, actions, groups, the seven gestures, the definitions — and the
// wall, which holds thirty-two drawings given by hands in a dozen countries, was not
// there at all. A reader arriving at the record could walk its whole front page and never
// learn that anybody had drawn anything for it. The drawings were mapped onto the entries
// they answer, onto the map, into the search and into the game, and were missing from the
// one page every reader sees first.
//
// It is not a fourth door in the room row. Those three are entries about the world — a
// date, a source, a name — and a drawing is not one of those things; putting it beside
// them as an equal cell is the same small lie that took groups out of that row. So the
// wall gets what groups got: its own band, under its own heading, found by reading.
//
// Four drawings, newest first, at the size a drawing deserves, each with the hand that
// made it and the country it came from, and the door into the room where all of them hang.
// Nothing is counted that the page cannot see: the hook hands over a page of the wall, so
// the band never claims a total it has not read.
export default function RecordWallBand() {
  const { cartoons, isPending } = useCartoonWall();

  if (isPending || !cartoons?.length) return null;

  return (
    <section id="the-wall" className="record-wall-band px-4 pb-7 pt-9 lg:px-10 lg:pt-12">
      <RecordSectionHeading title="The wall" />
      <p className="mb-5 max-w-[52ch] text-base leading-relaxed text-record-muted">
        Drawings given to the record, newest first — each one with the name of the hand that made
        it, the country it came from, and one line in the drawer’s own words.
      </p>

      <div className="grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4">
        {cartoons.slice(0, 4).map((drawing) => {
          const href = `/w/${cartoonSlug(drawing)}`;
          const hand = [drawing.artist_name, drawing.country].filter(Boolean).join(' · ');
          return (
            <Link key={drawing.id} to={href} className="block">
              <img
                src={drawing.display_image_url || drawing.image_url}
                alt={drawing.title ? `${drawing.title}, by ${drawing.artist_name}` : `A drawing by ${drawing.artist_name}`}
                loading="lazy"
                decoding="async"
                className="block aspect-[4/3] w-full border-t border-record-ink/30 bg-record-bone object-contain"
              />
              {/* The drawing's own name where it has one, and the hand under it either way.
                  A drawing that was given no title shows the hand rather than an invented
                  one — the record never writes a name for somebody else's work. */}
              <p className="mt-2 font-display text-[15px] font-bold uppercase leading-tight text-record-ink">
                {drawing.title || drawing.artist_name}
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-record-muted">
                {drawing.title ? hand : drawing.country || 'On the wall'}
              </p>
            </Link>
          );
        })}
      </div>

      <p className="mt-5">
        <Link
          to="/ClimateCartoons"
          className="inline-flex min-h-11 items-center border-b border-record-mark font-body text-sm font-bold text-record-mark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-record-mark"
        >
          Open the wall →
        </Link>
      </p>
    </section>
  );
}