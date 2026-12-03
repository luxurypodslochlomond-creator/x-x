import React from 'react';
import NewsDrawingPlate from '@/components/climate/wire/NewsDrawingPlate';
import NewsSourcePlate from '@/components/climate/wire/NewsSourcePlate';

export default function NewsPlate({ entry, to, photo, drawings = [], lead = false }) {
  if (photo?.src) return <NewsSourcePlate entry={entry} to={to} photo={photo} lead={lead} />;
  // ── ONE PLATE, AND THE COUNT OF THE OTHERS ────────────────────────────────────
  // Brian, 3 December: "or more than one?" A wire entry can be answered by several hands —
  // one entry on the record already carries four drawings — and this plate printed the
  // first and said nothing about the rest, so a story four people had drawn looked like a
  // story one person had. The plate still shows one drawing, because a row is a row; the
  // line under it now says how many more there are and opens the entry that holds them all.
  if (drawings[0]) return <NewsDrawingPlate drawing={drawings[0]} lead={lead} more={drawings.length - 1} entryTo={to} />;
  return null;
}