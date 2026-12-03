import React from 'react';
import { Link } from 'react-router-dom';
import { cartoonSlug } from '@/components/climate/cartoons/cartoonSlug';

export default function NewsDrawingPlate({ drawing, lead = false, more = 0, entryTo }) {
  const to = `/w/${cartoonSlug(drawing)}`;
  const pairing = drawing.wirePairing;
  return <figure className={`news-drawing${lead ? ' news-drawing--lead' : ''}`}>
    <Link to={to} className={`${lead ? 'news-lead-plate' : 'news-row-thumb'} news-plate-drawing`} aria-label={`Open ${drawing.title || 'the drawing'} by ${drawing.artist_name}`}>
      <img src={drawing.image_url} alt={drawing.title ? `${drawing.title}, by ${drawing.artist_name}` : `Drawing by ${drawing.artist_name}`} loading={lead ? 'eager' : 'lazy'} decoding="async" />
    </Link>
    <figcaption className="news-credit news-drawing-credit">
      <span className="news-drawing-relation">{pairing ? `Related cartoon · ${pairing.subject}` : 'The Wall · filed with this entry'}</span>
      {drawing.title && <Link to={to} className="news-drawing-door">{drawing.title}</Link>}
      {' · '}<Link to={`/ClimateCartoons/Artist/${encodeURIComponent(drawing.artist_name)}`} className="news-drawing-door">{drawing.artist_name}</Link>
      {pairing && <details className="news-drawing-reason"><summary>Why it’s here</summary><p>{pairing.reason} This is an editorial pairing, not an image of the event or a drawing commissioned for it.</p></details>}
      {drawing.credit && <span className="news-drawing-copyright">{drawing.credit}</span>}
      {/* The other hands that answered the same story. Said, not shown: a row carries one
          picture, and the entry holds the rest. */}
      {more > 0 && entryTo && (
        <Link to={entryTo} className="news-drawing-more mt-1 inline-block font-record-ui text-[11px] font-bold uppercase tracking-[0.14em] text-record-red">
          {more} more {more === 1 ? 'drawing' : 'drawings'} about this entry →
        </Link>
      )}
    </figcaption>
  </figure>;
}