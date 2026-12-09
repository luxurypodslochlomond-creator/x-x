import React from 'react';
import { Link } from 'react-router-dom';
import ShareCardButton from '@/components/climate/ShareCardButton';
import { buildDrawingShareCard, drawingShareLine } from '@/components/climate/cartoons/drawingCard';
import { recordOrigin } from '@/components/climate/recordAddress';
import { cartoonSlug } from '@/components/climate/cartoons/cartoonSlug';
import entryHref from '@/components/climate/cartoons/entryHref';
import DrawingConnections from '@/components/climate/cartoons/DrawingConnections';

// ── A DRAWING THAT ANSWERS AN ENTRY SAYS WHICH ROOM THE ENTRY IS IN ─────────────
// Brian, 9 December, on a phone: "when click on crisis etc in the wall goes to commons bro?
// I'm confused bro." He was not confused about the record. The wall said only "Drawn about:
// <title>", so tapping it moved him off the wall and into the Commons with nothing on the
// wall having said that is where he was going — a door that does not say where it goes is a
// riddle, which is the same rule the rail is built on.
// So the line names both things: what the entry is, and the room it lives in. A crisis or a
// solution is on the Commons; a story is on the Wire, and saying so is what stops a reader
// thinking the wire is part of the wall.
const ENTRY_ROOM = {
  climate_crisis: 'Crisis on the Commons',
  solution: 'Solution on the Commons',
  action: 'Action on the Commons',
  news: 'Story on the Wire',
};

export default function CartoonCaption({ cartoon, instant = false, onNavigate }) {
  const { title, artist_name, origin, for_line, who_line, credit, source_url, crisis_id, crisis_title, goal } = cartoon;
  // A placeholder is not a name, so it is never a door: a drawing whose hand is not yet known
  // prints the gap the record leaves rather than opening an artist's page that holds nothing.
  const named = artist_name && !/hand not yet named/i.test(artist_name);

  return (
    <figcaption className="cartoon-caption">
      {/* ── THE HAND IS A DOOR, NOT JUST A NAME ─────────────────────────────────────
          Brian, 3 December: "when you tap on the images… need to find artist too, know what
          I mean bro when tap click through."
          He is right, and it was the plainest fault left in the room. A reader could tap a
          drawing, read the name under it, and then find no way to reach that person: the
          artist's own page existed, the index of hands existed, and the caption under every
          single drawing printed the name as text and stopped there. The one place a reader
          meets a cartoonist is the one place that would not take them to them.
          So the name is now the door to everything that hand has given the record — their
          drawings, their own words, the address they can be sent on by — and it sits exactly
          where it always sat, under the drawing, as a signature rather than a title. */}
      <p className="cartoon-byline record-meta">
        {named
          ? <Link className="cartoon-byline-hand" to={`/ClimateCartoons/Artist/${encodeURIComponent(artist_name)}`} onClick={onNavigate}>{artist_name}</Link>
          : artist_name}
        {origin && <span> · {origin}</span>}
      </p>
      {title && <h3>{title}</h3>}
      {/* Who the hand is, in the sender's own words, where the sender gave one. A line under
          one picture, never a profile page: most hands send nothing here, and the wall then
          says nothing rather than writing a biography nobody gave it. */}
      {who_line && <p className="cartoon-who-line record-meta" dir="auto">{who_line}</p>}
      {for_line && <p className="cartoon-own-words record-meta" dir="auto">{for_line}</p>}
      {entryHref(cartoon) && <Link className="cartoon-source" to={entryHref(cartoon)} onClick={onNavigate}>{ENTRY_ROOM[cartoon.crisis_type] || ENTRY_ROOM.climate_crisis}: {crisis_title || 'an entry on the record'}</Link>}
      <DrawingConnections cartoon={cartoon} onNavigate={onNavigate} />
      <div className="cartoon-provenance">
        {credit && <p className="record-meta">{credit}</p>}
        {source_url && <a className="cartoon-source" href={source_url} target="_blank" rel="noopener noreferrer">At its source ↗</a>}
        {/* ── A DRAWING IS PASSED ON THE SAME WAY THE RECORD IS ────────────────────
            Brian, 27 November: "cartoons should work the same way… we could replace our
            record image with the cartoons and description credit etc… people know exactly
            what they're going on about, what they're sending."

            So this is now the record's own share window, carrying the drawing instead of
            the painting: the picture whole, the drawer's name and their own line, the
            credit, the code and every named door — the same one door everywhere. Three
            things were missing from it before: the words (they were not travelling, so a
            copy handed over a bare link), the credit line (it looked for the record's field,
            not the drawing's), and an address a person can say out loud — /w/<name> rather
            than a row of hex nobody types. */}
        <ShareCardButton
          inline
          instant={instant}
          entry={cartoon}
          build={buildDrawingShareCard}
          label="Share this drawing"
          iconOnly
          description={drawingShareLine(cartoon)}
          includeMessage
          windowTitle="Share this drawing"
          alt={cartoon.title ? `${cartoon.title}, drawn by ${cartoon.artist_name}` : `A drawing by ${cartoon.artist_name}`}
          link={`${recordOrigin()}/w/${cartoonSlug(cartoon)}`}
        />
      </div>
    </figcaption>
  );
}