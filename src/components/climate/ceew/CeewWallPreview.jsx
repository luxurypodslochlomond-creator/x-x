import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';

// ── THE ROOM SHE WOULD BE JOINING, SHOWN RATHER THAN DESCRIBED ───────────────
// A sheet that talks about a wall an institution has never seen is asking it to imagine the
// thing. Six drawings out of thirty-two is asking it to look. So the sheet carries the wall
// itself, read live from the same table the room reads, which also means it can never claim a
// count the wall has stopped having.
//
// Nothing here is CEEW's, and nothing here is presented as if it were: every drawing carries
// the hand that made it and the country it was drawn in, because that is the whole argument
// the sheet is making.

export default function CeewWallPreview() {
  const [drawings, setDrawings] = useState(null);

  useEffect(() => {
    let live = true;
    base44.entities.ClimateCartoon.filter({ status: 'published' }, { sort: '-created_date', limit: 40 })
      .then((page) => {
        if (!live) return;
        setDrawings((page.items || page).filter((d) => d.image_url));
      })
      .catch(() => {
        if (live) setDrawings([]);
      });
    return () => {
      live = false;
    };
  }, []);

  const shown = (drawings || []).slice(0, 6);
  const places = new Set((drawings || []).map((d) => d.country).filter(Boolean));

  return (
    <div className="border-2 border-[#141210]">
      <div className="px-3 py-2 border-b-2 border-[#141210] flex items-baseline justify-between gap-2 flex-wrap">
        <p className="text-[9.5px] font-black font-mono uppercase tracking-[0.18em] text-[#141210]">On the wall now</p>
        <p className="text-[9px] font-mono uppercase tracking-wide text-[#b3261e]">
          {drawings === null
            ? 'reading the wall'
            : `${drawings.length} drawings · ${places.size} countries · every one credited`}
        </p>
      </div>

      <div className="grid grid-cols-3 divide-x divide-y divide-[#141210]/15">
        {shown.map((d) => (
          <Link key={d.id} to="/ClimateCartoons" className="group block p-1.5 hover:bg-[#141210]/5 transition-colors">
            <img
              src={d.image_url}
              alt={d.title ? `${d.title}, by ${d.artist_name}` : `Drawing by ${d.artist_name}`}
              loading="lazy"
              className="w-full aspect-[4/3] object-cover border border-[#141210]/30"
            />
            <p className="mt-1 text-[8.5px] font-black font-mono uppercase tracking-wide text-[#141210] leading-tight truncate">
              {d.artist_name}
            </p>
            {d.country && (
              <p className="text-[8px] font-mono uppercase tracking-wide text-[#b3261e] leading-tight truncate">{d.country}</p>
            )}
          </Link>
        ))}
      </div>

      {drawings !== null && shown.length === 0 && (
        <p className="px-3 py-4 text-[11px] font-mono text-[#5a5246]">The wall is being read.</p>
      )}

      <Link
        to="/ClimateCartoons"
        className="block px-3 py-2 border-t-2 border-[#141210] text-[9.5px] font-black font-mono uppercase tracking-wide text-[#141210] hover:text-[#b3261e] transition-colors"
      >
        Open the wall →
      </Link>
    </div>
  );
}