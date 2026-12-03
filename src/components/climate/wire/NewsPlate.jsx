import React from 'react';
import { Link } from 'react-router-dom';
import { cartoonSlug } from '@/components/climate/cartoons/cartoonSlug';

// ── THE PICTURE A WIRE ENTRY WEARS, AND WHY IT WEARS THAT ONE ───────────────────
// Brian, 3 December: "why wire have no images in places, should cartoons be in there and
// should they be connected to cartoonist for all right reasons."
//
// Three answers, in the order the record is allowed to give them:
//
//   1. The entry's own photograph, where it has one. Nothing beats the thing itself.
//   2. A drawing a hand actually made ABOUT this entry — the join the keeper makes on the
//      wall. It stands second only because a photograph of the event is the event; a drawing
//      is the best picture an entry without one can have, and it is never a stand-in, because
//      somebody made it for this story in particular.
//   3. The record's own mark for the subject the entry is filed under, credited as a mark.
//
// A drawing is not printed anonymously. It carries the name of the hand that made it, and
// that name is a door to everything that hand has given the record; the drawing itself is a
// door to its own page, where it stands with its drawer's line and its credit; and where a
// keeper has tied several drawings to one entry, the line says so rather than pretending one
// drawing is the whole answer. That is the connection Brian asked for, and it is the reason
// the connection is worth making: a reader who meets a drawing here can walk to the person.
const artistHref = (name) => (name ? `/ClimateCartoons/Artist/${encodeURIComponent(name)}` : null);
const drawingHref = (drawing) => (
  drawing?.title || drawing?.artist_name
    ? `/w/${cartoonSlug(drawing)}`
    : `/ClimateCartoons/Sheet/${drawing.id}`
);

export default function NewsPlate({ entry, to, photo, drawings = [], lead = false }) {
  const plateClass = lead ? 'news-lead-plate' : 'news-row-thumb';
  // A picture on a card opens the entry. A picture on the entry's own page simply stands
  // there, because a photograph that links to the page it is printed on is a door onto itself.
  const frame = (className, child) => (to
    ? <Link to={to} className={className} aria-label={`Read ${entry.headline}`}>{child}</Link>
    : <span className={className}>{child}</span>);

  // The entry's own photograph.
  if (photo?.src) {
    return (
      <figure>
        {frame(plateClass, <img src={photo.src} alt={photo.borrowed ? '' : entry.headline} loading={lead ? 'eager' : 'lazy'} decoding="async" onError={photo.onError} />)}
        {photo.credit && <figcaption className="news-credit">{photo.credit}</figcaption>}
      </figure>
    );
  }

  // A drawing made about this entry.
  const drawing = drawings[0];
  if (drawing) {
    const hand = artistHref(drawing.artist_name);
    return (
      <figure className={`news-drawing${lead ? ' news-drawing--lead' : ''}`}>
        {frame(`${plateClass} news-plate-drawing`, <img
          src={drawing.image_url}
          alt={drawing.title ? `${drawing.title}, drawn by ${drawing.artist_name}` : `A drawing about this entry by ${drawing.artist_name}`}
          loading={lead ? 'eager' : 'lazy'}
          decoding="async"
        />)}
        <figcaption className="news-credit news-drawing-credit">
          {drawing.title && <>{drawing.title} · </>}
          Drawn by{' '}
          {hand ? <Link to={hand} className="news-drawing-door">{drawing.artist_name}</Link> : drawing.artist_name}
          {' '}about this entry
          {drawings.length > 1 && <> · one of {drawings.length} drawings about it</>}
          {drawing.credit && <> · {drawing.credit}</>}
          {' · '}
          <Link to={drawingHref(drawing)} className="news-drawing-door">the drawing →</Link>
        </figcaption>
      </figure>
    );
  }

  // ── NO PICTURE MEANS NO FRAME ─────────────────────────────────────────────────
  // Brian, 3 December, holding up a photograph of the Wire: "why getting this not coolasfuck."
  // He was looking at the lead — a tall black plate with a yellow warning triangle and the
  // word CRISIS in it, sitting between the date and the headline. It had been built to fill
  // the space a photograph would have taken, and it filled it with a hazard sign: a story
  // that looked like an alert, and the headline pushed below the fold of its own lead.
  //
  // A wire entry with no photograph and no drawing is a text story. A record's diary prints
  // type when there is no picture — it does not print an empty frame and then decorate the
  // frame to hide that it is empty. The subject's own mark still rides in the lead's kicker
  // and in every row's meta line, small and printed, so nothing reads as missing.
  return null;
}