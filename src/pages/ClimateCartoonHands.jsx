import React from 'react';
import { Link } from 'react-router-dom';
import ClimateRecordShell from '@/components/climate/ClimateRecordShell';
import { CARTOON_HANDS } from '@/components/climate/cartoons/hands';
import '@/components/climate/cartoons/artist/hand-page.css';

// ── EVERY HAND THE ROOM CAN NAME, IN ONE PLACE ────────────────────────────────
// The cards were built one at a time and each one answered only at its own address, which
// meant the room could hand a cartoonist a link but could not show anybody the room. This is
// the index: every hand the record can name from their own words, with the country they gave
// themselves, and a door to their card.
//
// Nothing is ranked, counted or sorted by worth. The order is the order the room met them.
export default function ClimateCartoonHands() {
  return (
    <ClimateRecordShell
      compact
      wide
      eyebrow="The record · the cartoon room"
      returnTo="/ClimateCartoons"
      returnLabel="The wall"
      footer="A country is printed because the hand said it. Where a hand has not said, there is no country — the record does not guess where a person is from."
    >
      <div className="hand-page">
        <h1 className="hand-head">The hands in the room</h1>
        <p className="hand-open-what">
          Every cartoonist this room can name from their own words — the hands who spoke on the
          biennial's online session on Sunday 29 November, and the ones whose drawings are already
          on the wall. Each one has an address that does not move, and a card that can be sent.
        </p>

        <ul className="mt-8 list-none p-0">
          {CARTOON_HANDS.map((hand) => (
            <li key={hand.slug} className="border-t border-record-ink/15 py-5">
              <Link to={hand.to} className="no-underline">
                <span className="block font-heading text-[1.35rem] font-bold leading-tight text-record-ink">
                  {hand.name}
                </span>
              </Link>
              <span className="mt-1 block font-mono text-[0.66rem] uppercase tracking-[0.16em] text-record-red">
                {[hand.country, hand.role].filter(Boolean).join(' · ')}
              </span>
              {hand.words && (
                <p className="mt-2 text-[0.95rem] leading-relaxed text-record-ink">{hand.words}</p>
              )}
              <Link
                to={hand.to}
                className="mt-2 inline-block text-[0.8rem] text-record-red underline"
              >
                {hand.slug === 'francis-umendu-odupute' ? 'His page and his card' : 'Their card'}
              </Link>
            </li>
          ))}
        </ul>

        <section className="hand-section">
          <h2 className="hand-head">Not on this list yet</h2>
          <p className="hand-open-what">
            Hanan Alkarargy, Grace Ese Obakina, Lina, Giddy and Sree were all in the room and all
            spoke. None of them said where they are, so none of them has a country here — and a
            name that is spelled like a place is not a place. Send the record their country in
            their own words and they get a card, on the same day.
          </p>
        </section>
      </div>
    </ClimateRecordShell>
  );
}