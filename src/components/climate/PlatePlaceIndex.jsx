import React, { useMemo } from 'react';
import '@/components/climate/map/plate-place-index.css';

/* ── THE PLATE'S GAZETTEER ────────────────────────────────────────────────────────
   A stipple plate can say where, but it cannot say what: a dot on West Africa is mute
   until a thumb happens to land on it, and on a phone the whole plate is the width of
   a palm. So the places the record actually stands in are named underneath the
   engraving, the way an atlas plate carries its index.

   ── AND IT IS AN INDEX, NOT A ROW OF CHIPS ────────────────────────────────────
   It was eight-pixel and nine-pixel mono type in bordered pills, sorted with the
   biggest count first. On a plate this size that read as dust under the world and as a
   leaderboard of places, which is the one thing this record does not print. An atlas
   index is set in columns, in alphabetical order, with the figure small and the name
   at reading size — so a reader can find a country by looking where the alphabet puts
   it, and no country is ranked above another because it happens to hold more.

   Nothing is listed that has no mark, and no place is named that the record cannot
   honestly put on its plate: this is the plate's own contents, read out. */
export default function PlatePlaceIndex({ marks = [], selectedId, onPick, collapsible = false }) {
  const places = useMemo(() => {
    const by = new Map();
    marks.forEach((m) => {
      const name = (m.country || '').trim();
      if (!name) return;
      if (!by.has(name)) by.set(name, { name, count: 0, first: m });
      by.get(name).count += 1;
    });
    return [...by.values()].sort((a, b) => a.name.localeCompare(b.name));
  }, [marks]);

  if (places.length === 0) return null;

  const openPlace = marks.find((m) => m.id === selectedId)?.country;

  const index = (
    <div className="record-map-gazetteer">
      <p className="record-map-gazetteer-head">
        <strong>Where the marks stand</strong>
        <span>{places.length} {places.length === 1 ? 'place' : 'places'} · the plate’s own index, in alphabetical order</span>
      </p>
      <ul className="record-map-gazetteer-list">
        {places.map((p) => {
          const on = p.name === openPlace;
          return (
            <li key={p.name}>
              <button
                type="button"
                onClick={() => onPick && onPick(p.first)}
                aria-pressed={on}
                title={`${p.name} · ${p.count} ${p.count === 1 ? 'entry' : 'entries'} standing here`}
              >
                <span className="record-map-gazetteer-place">{p.name}</span>
                <span className="record-map-gazetteer-count" aria-hidden="true">{p.count}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
  return collapsible ? <details className="record-map-fold"><summary>Browse places · {places.length}</summary>{index}</details> : index;
}