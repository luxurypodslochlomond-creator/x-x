import React from 'react';

// ── THE MARKS ARE CUT, NOT DRAWN ─────────────────────────────────────────────
// Brian, 29 December: "why custom marks feel like seen before bro?" Because they were:
// one-and-a-half-pixel hairlines in a twenty-four-pixel box is the exact grammar of every
// icon set on earth. Drawing a glyph by hand in a borrowed grammar still produces a
// borrowed mark — the hand does not show, the grammar does.
//
// A stencil is a different grammar. It is a shape cut out of a sheet, so it is filled,
// it is heavy, and it survives being seen at a distance, on a dark ground, through a
// windscreen. Container markings, ISO hazard plates and lorry liveries are all stencils
// for that reason and for no other.
//
// So every mark here is one filled mass. Where something has to be *inside* a mark — the
// straps across a load, the rules on a page, the needle in a tacho — it is knocked out
// with fillRule="evenodd", which cuts a real hole rather than painting a lighter line on
// top. A hole is the background showing through, so a mark sits on paper or on ink
// without ever needing a second colour for its detail.
//
// The six doors carry the six marks a driver already reads: a flatbed with a strapped
// load, a page with a folded corner, a drawer with a handle, a unit and its trailer, a
// tachograph disc with a needle in it, and a road going on. Nothing here is a chevron.

const Mark = ({ size = 18, tone = '#FFB020', children }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={tone} aria-hidden="true" focusable="false">
    {children}
  </svg>
);

// ── THE DOORS ────────────────────────────────────────────────────────────────

// A load strapped to a bed. The straps are the cut, not a drawn line.
export function LoadMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path fillRule="evenodd" d="M4.4 3.6h13.4v9.2H4.4zM6.9 3.6h1.5v9.2H6.9zM13.8 3.6h1.5v9.2h-1.5z" />
      <path d="M2.4 13.8h19.2v2.8H2.4z" />
      <circle cx="6.6" cy="19.3" r="1.9" />
      <circle cx="17.4" cy="19.3" r="1.9" />
    </Mark>
  );
}

// A page with a folded corner and its rules knocked through it.
export function BookMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path fillRule="evenodd" d="M4 2.6h11.6l4.6 4.6v14.2H4zM15.6 2.6v4.6h4.6zM7.3 10.8h9.4v1.7H7.3zM7.3 14.2h9.4v1.7H7.3zM7.3 17.6h6v1.7h-6z" />
    </Mark>
  );
}

// A drawer, with the handle cut out of the front.
export function ArchiveMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path fillRule="evenodd" d="M2.4 4.2h19.2v15.6H2.4zM5.1 6.9h13.8v10.2H5.1zM9.5 11.1h5v2H9.5z" />
    </Mark>
  );
}

// A unit, with a windscreen cut out of the cab.
export function UnitMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path d="M2.2 5.6h11.2v9.6H2.2z" />
      <path fillRule="evenodd" d="M13.4 8.4h3.6l3.4 3.9v2.9h-7zM15.2 10.1h1.6l1.9 2.2h-3.5z" />
      <circle cx="6.2" cy="17.8" r="2.2" />
      <circle cx="16.4" cy="17.8" r="2.2" />
    </Mark>
  );
}

// ── THE CAB IS THE WHEEL, NOT THE ROAD ───────────────────────────────────────
// Brian, 31 December: "why cab icon in nav a road?" Because it was one, and he was right to
// stop at it. A road is what the wagon is on; it is not where the man is. The cab is the one
// place in the whole product he actually sits, so its mark is the thing his hands are on: a
// wheel, cut as a filled ring with three spokes and the hub knocked out of the middle.
//
// It is also the honest answer to "will transport people be put off". A cowboy does not want a
// tidy cloud or a smiling lorry — he wants to recognise the thing he is holding. Nobody in this
// trade has ever failed to read a steering wheel at a glance, in the dark, through a windscreen.
export function CabMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path fillRule="evenodd" d="M12 1.9a10.1 10.1 0 1 0 0 20.2 10.1 10.1 0 0 0 0-20.2zm0 3.4a6.7 6.7 0 1 1 0 13.4 6.7 6.7 0 0 1 0-13.4z" />
      <path d="M5.4 10.9h13.2v2.2H5.4z" />
      <path d="M10.9 12h2.2v9.1h-2.2z" />
      <circle cx="12" cy="12" r="2.9" />
    </Mark>
  );
}

// The tachograph disc. A ring, and a lollipop needle inside the hole — the one mark here
// that could only belong to this product, because it is the thing that ends a driver's day.
export function PlateMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path fillRule="evenodd" d="M12 2.4a9.6 9.6 0 100 19.2 9.6 9.6 0 000-19.2zM12 5.9a6.1 6.1 0 100 12.2 6.1 6.1 0 000-12.2zM12 6.9c-.95 0-1.7.75-1.7 1.7 0 .55.25.98.65 1.28l-.55 3.55h3.2l-.55-3.55c.4-.3.65-.73.65-1.28 0-.95-.75-1.7-1.7-1.7z" />
    </Mark>
  );
}

// The way on: a road that widens toward you, with its centre line cut through it.
export function WayMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path fillRule="evenodd" d="M9.3 2.6h5.4l4.3 18.8H5zM11.35 5.4h1.3v2.7h-1.3zM11.35 9.9h1.3v2.7h-1.3zM11.35 14.4h1.3v2.7h-1.3z" />
    </Mark>
  );
}

// ── THE REST OF THE BOOK ────────────────────────────────────────────────────

export function PaperMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path fillRule="evenodd" d="M5 2.6h14v18.8H5zM7.7 6.6h8.6v1.7H7.7zM7.7 10.2h8.6v1.7H7.7zM7.7 13.8h8.6v1.7H7.7zM7.7 17.4h5.4v1.7H7.7z" />
    </Mark>
  );
}

// ── THE CROSSING IS A SHIP, NOT A SIGNPOST ───────────────────────────────────
// Brian, 31 December, on the forked road that stood here for an hour: "forks feel old and not
// custom". He was right, and the reason is worth keeping: a fork is wayfinding, and wayfinding
// belongs to a motorway sign, not to a freight book. Nobody in this trade draws a decision as a
// Y. They say "I'm on the boat" — and the boat is the thing a man actually remembers about a
// week in Europe: the queue for it, the strap on it, the sleep in it.
//
// So the crossing wears a ferry: funnel, two windows knocked out of the superstructure, a hull
// that narrows to the waterline and the water itself. It is the only mark in the set with a
// horizon in it, and at twenty-six pixels it is still unmistakably a ship.
export function CrossingMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path d="M10.4 2.8h3.2v3.4h-3.2z" />
      <path fillRule="evenodd" d="M5.9 6.2h12.2v6.6H5.9zM8.3 8.3h2.4v2.1H8.3zM13.3 8.3h2.4v2.1h-2.4z" />
      <path d="M3.4 12.8h17.2l-3.2 6.1H6.6z" />
      <path d="M1.6 19.9h20.8v1.9H1.6z" />
    </Mark>
  );
}

// ── AND THE MONEY IS A TICKET, NOT A PAGE ────────────────────────────────────
// A folded-corner page is the document glyph every app on earth uses, and on the door marked
// "invoices" it was the one mark that could have belonged to anybody. A haulier does not carry
// pages, he carries tickets: a docket with a torn top edge where it came off the book, and the
// figures written down it. This is that docket, cut — the tear is the shape, the lines are holes.
export function TicketMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path
        fillRule="evenodd"
        d="M4.6 7.4l2.6-2.6 2.6 2.6 2.6-2.6 2.6 2.6 2.6-2.6 2.6 2.6v13.4H4.6zM7.4 9.6h9.2v1.7H7.4zM7.4 13h9.2v1.7H7.4zM7.4 16.4h5.6v1.7H7.4z"
      />
    </Mark>
  );
}

// ── THE ROAD IS DRAWN ONCE, UNDER ONE NAME ───────────────────────────────────
// RoadMark used to sit beside WayMark with the identical path, character for character — the
// same drawing exported twice under two names, worn by the cab door and the way home. On 31
// December it was still there even after being called out, which is the worst kind of fault: a
// duplicate nobody can see because it looks like a decision.
//
// It is gone. There is one road in this book and it is WayMark. Anything that wants a road asks
// for WayMark, so the book can never again show one picture in two places and call them two.

// ── THE TUNNEL IS A HOLE IN A HILL, NOT A TRAILER ─────────────────────────────
// The tunnel door wore a flatbed trailer, which says nothing at all about a tunnel — a mark that
// has to be explained is a mark that has failed. This is the portal itself: a filled arch with
// the mouth cut out of it and the centre line of the road going into the dark.
export function TunnelMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path d="M2.6 21.6V11.2a9.4 9.4 0 0118.8 0v10.4h-4.6V11.2a4.8 4.8 0 00-9.6 0v10.4z" />
      <path d="M11.4 15.6h1.2v6h-1.2z" />
    </Mark>
  );
}

// ── OVERWEIGHT IS A WEIGHT ───────────────────────────────────────────────────
// The mark for "overweight" is the thing the bridge measures, not a picture of a bridge: a
// block with its handle cut out of the top and a band cut through the face.
export function WeightMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path d="M9.4 2.6h5.2v3.2H9.4z" />
      <path fillRule="evenodd" d="M4.4 5.8h15.2l2.4 15H2zM8.2 11.4h7.6v1.9H8.2z" />
    </Mark>
  );
}

// ── A FINE IS A NOTICE WITH A STAMP ON IT ────────────────────────────────────
// The one thing every penalty has in common is that it arrives as paper with a seal on it. So
// the mark is a page with the seal cut out of the corner — a ring in negative, which is how a
// stamp actually sits on a document.
export function NoticeMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path
        fillRule="evenodd"
        d="M4.4 2.6h15.2v18.8H4.4zM7 6.4h10v1.7H7zM7 9.8h6.6v1.7H7zM15.8 12.6a3.2 3.2 0 100 6.4 3.2 3.2 0 000-6.4zM15.8 13.8a2 2 0 110 4 2 2 0 010-4z"
      />
    </Mark>
  );
}

// ── USA ENTRY IS A PASSPORT ──────────────────────────────────────────────────
// It wore the tachograph disc, which is the one mark in the set that has nothing whatever to do
// with a border — a disc that ends your day cannot stand for a country you need a visa for. A
// driver crossing into the States carries a passport, and a passport is a book with a seal on
// the cover: the seal is the hole, the bar under it is the band.
export function PassportMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path fillRule="evenodd" d="M4.8 2.6h14.4v18.8H4.8zM12 7a3.1 3.1 0 100 6.2A3.1 3.1 0 0012 7zM7.4 16h9.2v1.8H7.4z" />
    </Mark>
  );
}

export function ClipMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path fillRule="evenodd" d="M8.4 2.6h7.2v2.8h-4.2v12.4a1.3 1.3 0 002.6 0V7.4h2.8v10.4a4.1 4.1 0 01-8.2 0z" />
    </Mark>
  );
}

export function LockMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path d="M8 10.4V8a4 4 0 018 0v2.4h-1.9V8a2.1 2.1 0 10-4.2 0v2.4z" />
      <path fillRule="evenodd" d="M4.8 10.4h14.4v10H4.8zM11.1 13.4h1.8v3.4h-1.8z" />
    </Mark>
  );
}

export function PencilMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path fillRule="evenodd" d="M15.1 2.6l6.3 6.3L9.4 20.9 2.2 22.7l1.8-7.2zM15.1 6.5l-1.6 1.6 2.9 2.9 1.6-1.6z" />
    </Mark>
  );
}

export function PercentMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <circle cx="7.6" cy="7.6" r="2.7" />
      <circle cx="16.4" cy="16.4" r="2.7" />
      <path d="M19.9 2.6l1.7 1.7L4.3 21.4l-1.7-1.7z" />
    </Mark>
  );
}

export function CrackMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path fillRule="evenodd" d="M3.2 3.4h17.6v17.2H3.2zM13.9 3.4l-3.6 6.4h2.7l-2.3 5.2 5.4-7.4h-2.9l2.6-4.2z" />
    </Mark>
  );
}

export function CameraMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path d="M8.6 6.4l1.5-2.6h3.8l1.5 2.6z" />
      <path fillRule="evenodd" d="M2.8 6.4h18.4v14.2H2.8zM12 9.4a4.1 4.1 0 100 8.2 4.1 4.1 0 000-8.2z" />
    </Mark>
  );
}

export function OfficeMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path fillRule="evenodd" d="M2.6 5.6h7.2l2.2 2.8h9.4v11.4H2.6zM8.4 12.4h7.2v1.9H8.4z" />
    </Mark>
  );
}

export function MicMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path d="M9 5a3 3 0 016 0v6a3 3 0 01-6 0z" />
      <path fillRule="evenodd" d="M4.4 10.6h2.1a5.5 5.5 0 0011 0h2.1a7.6 7.6 0 01-6.6 7.5v2.5h3v2.1H7.9v-2.1h3v-2.5a7.6 7.6 0 01-6.5-7.5z" />
    </Mark>
  );
}

export function PlusMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path d="M10.4 3.4h3.2v6.9h6.9v3.2h-6.9v6.9h-3.2v-6.9H3.5v-3.2h6.9z" />
    </Mark>
  );
}

export function PasteMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path d="M9.4 2.4h5.2v3.4H9.4z" />
      <path fillRule="evenodd" d="M4.6 4.4h3.2v2.6h8.4V4.4h3.2v17.2H4.6zM8 10.4h8v1.8H8zM8 13.9h8v1.8H8z" />
    </Mark>
  );
}

export function SkipMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path d="M2.6 6.6h18.8v2.6H2.6z" />
      <path fillRule="evenodd" d="M5.2 9.2h13.6l-1.7 11.4H6.9zM9.6 11.6h1.6v6.4H9.6zM12.8 11.6h1.6v6.4h-1.6z" />
    </Mark>
  );
}

export function GateMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path fillRule="evenodd" d="M3.6 2.6h16.8v15.4h-2.6V5.2H6.2v12.8H3.6zM9.2 12.6h5.6v7.8H9.2z" />
      <path d="M1.6 18h20.8v2.6H1.6z" />
    </Mark>
  );
}

// What leaves the book is a card with a stamp corner, not a share arrow.
export function ShareMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path fillRule="evenodd" d="M2.8 4.6h18.4v14.8H2.8zM14.6 4.6v5.2h6.6zM6.6 10.4h6v1.8h-6zM6.6 14.2h4v1.8h-4z" />
    </Mark>
  );
}

export function TrailerMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path d="M2.6 5.4h15.6v9.6H2.6z" />
      <path d="M18.2 9.6h3.2v5.4h-3.2z" />
      <circle cx="8.4" cy="17.8" r="2.1" />
      <circle cx="14.2" cy="17.8" r="2.1" />
    </Mark>
  );
}

// ── THE BAY CLOCK ────────────────────────────────────────────────────────────
// The one mark on the cab that is a time rather than a thing. It is a dial with the ring cut
// out of it and the two hands cut back through the hole — because a wait is measured, not
// symbolised, and a little arrow going round in a circle is the grammar of a loading spinner,
// which is the one thing a man standing on a bay for four hours does not need to be shown.
export function ClockMark({ size = 18, tone = '#FFB020' }) {
  return (
    <Mark size={size} tone={tone}>
      <path
        fillRule="evenodd"
        d="M12 1.9a10.1 10.1 0 1 0 0 20.2 10.1 10.1 0 0 0 0-20.2zm0 3.2a6.9 6.9 0 1 1 0 13.8 6.9 6.9 0 0 1 0-13.8zM11.05 7.1h1.9v5.5l3.7 2.2-.95 1.6-4.65-2.75z"
      />
    </Mark>
  );
}