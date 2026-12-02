import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import ClimateRecordShell from '@/components/climate/ClimateRecordShell';
import { CARTOON_HANDS } from '@/components/climate/cartoons/hands';
import '@/components/climate/cartoons/artist/hand-page.css';

// ── EVERY HAND THE ROOM CAN NAME, IN ONE PLACE ────────────────────────────────
// The cards were built one at a time and each answered only at its own address, which meant
// the room could hand a cartoonist a link but could not show anybody the room. This is the
// index: every hand on the wall, read live from the same table the wall reads, beside the
// hands who spoke on the biennial's online session and have nothing on the wall yet.
//
// The country comes from the same place the wall gets it: what the hand said themselves. A
// hand whose country nobody has given simply has none here, and is not left off because of it.
//
// Nothing is ranked, scored or sorted by worth. It is sorted by country so a reader can see
// the room is not one place, and within a country by name, because that is the only fair order.
const byName = (a, b) => a.name.localeCompare(b.name);

export default function ClimateCartoonHands() {
  const [wall, setWall] = useState(null);

  useEffect(() => {
    let cancelled = false;
    base44.entities.ClimateCartoon
      .filter({ status: 'published' }, { sort: '-created_date', limit: 200 })
      .then((page) => { if (!cancelled) setWall(page.items || []); });
    return () => { cancelled = true; };
  }, []);

  const rows = (() => {
    const artists = new Map();
    (wall || []).forEach((drawing) => {
      const name = drawing.artist_name;
      if (!name) return;
      const row = artists.get(name) || { name, country: drawing.country || '', drawings: 0 };
      row.drawings += 1;
      if (!row.country && drawing.country) row.country = drawing.country;
      artists.set(name, row);
    });

    const list = [...artists.values()].map((row) => {
      const hand = CARTOON_HANDS.find((h) => row.name.toLowerCase().startsWith(h.name.toLowerCase()));
      return {
        key: row.name,
        name: row.name,
        country: hand?.country || row.country,
        role: hand?.role || '',
        words: hand?.words || '',
        drawings: row.drawings,
        to: hand?.to || `/ClimateCartoons/Artist/${encodeURIComponent(row.name)}`,
        door: hand ? 'Their card' : 'Their drawings',
      };
    });

    // The hands who spoke and have nothing on the wall yet still belong in the room.
    CARTOON_HANDS.forEach((hand) => {
      const onWall = list.some((row) => row.name.toLowerCase().startsWith(hand.name.toLowerCase()));
      if (onWall) return;
      list.push({
        key: hand.slug,
        name: hand.name,
        country: hand.country,
        role: hand.role,
        words: hand.words,
        drawings: 0,
        to: hand.to,
        door: 'Their card',
      });
    });

    return list.sort((a, b) => (a.country || 'zz').localeCompare(b.country || 'zz') || byName(a, b));
  })();

  const countries = [...new Set(rows.map((row) => row.country).filter(Boolean))];

  return (
    <ClimateRecordShell
      compact
      wide
      eyebrow="The record · the cartoon room"
      returnTo="/ClimateCartoons"
      returnLabel="The wall"
      footer="A country is printed because the hand gave it. Where a hand has not said, there is no country — the record does not guess where a person is from."
    >
      <div className="hand-page">
        <h1 className="hand-head">The hands in the room</h1>
        <p className="hand-open-what">
          Every cartoonist this room can name from their own words — the hands whose drawings are
          on the wall, and the ones who spoke on the biennial's online session on Sunday 29
          November. Each one has an address that does not move, and a card that can be sent.
        </p>

        <p className="hand-open-what">
          {wall === null
            ? 'Counting the hands…'
            : `${rows.length} hands · ${countries.length} countries · ${wall.length} drawings.`}
        </p>

        <ul className="mt-8 list-none p-0">
          {rows.map((row) => (
            <li key={row.key} className="border-t border-record-ink/15 py-5">
              <Link to={row.to} className="no-underline">
                <span className="block font-heading text-[1.35rem] font-bold leading-tight text-record-ink">
                  {row.name}
                </span>
              </Link>
              <span className="mt-1 block font-mono text-[0.66rem] uppercase tracking-[0.16em] text-record-red">
                {[row.country, row.role].filter(Boolean).join(' · ') || 'COUNTRY NOT YET GIVEN'}
              </span>
              {row.words && (
                <p className="mt-2 text-[0.95rem] leading-relaxed text-record-ink">{row.words}</p>
              )}
              <Link to={row.to} className="mt-2 inline-block text-[0.8rem] text-record-red underline">
                {row.door}
                {row.drawings > 1 ? ` · ${row.drawings} drawings` : ''}
              </Link>
            </li>
          ))}
        </ul>

        <section className="hand-section">
          <h2 className="hand-head">Not on this list yet</h2>
          <p className="hand-open-what">
            Grace Ese Obakina, Lina, Giddy and Sree were all in the room and all spoke. None of
            them said where they are, and none of them has a drawing on the wall, so none of them
            is listed here — not because they are left out, but because the record will not print
            a country it was not given. Send their country in their own words and they get a card
            on the same day.
          </p>
        </section>
      </div>
    </ClimateRecordShell>
  );
}