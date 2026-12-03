import React from 'react';
import '@/components/climate/map/map-band-head.css';

/* One band head for the rooms under the plate, so the page keeps one voice all the way
   down: the eyebrow in the record's red, the name of the band at plate scale, and the
   sentence that says what it is in the reading voice. Rules only — never a card. */
export default function MapBandHead({ eyebrow, title, standfirst, titleId, red = false }) {
  return (
    <div className={`record-map-bandhead${red ? ' record-map-bandhead--red' : ''}`}>
      <p className="record-map-bandhead-eyebrow">{eyebrow}</p>
      <h2 id={titleId}>{title}</h2>
      {standfirst ? <p className="record-map-bandhead-standfirst">{standfirst}</p> : null}
    </div>
  );
}