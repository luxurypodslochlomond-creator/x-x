import { useState } from 'react';
import { CATEGORY_IMAGE, IMAGES, RECORD_COVER_SCREEN } from '@/components/climate/categoryImages';
import useDrawingForEntry from '@/components/climate/cartoons/useDrawingForEntry';

// ── A BORROWED PICTURE IS NOT THE ENTRY'S PICTURE ──────────────────────────────
// This used to answer one question: what shall we show? It now answers two, because the
// second one was the whole of Brian's complaint on 18 November — "images look fake" — and
// the answer was that the record was printing stock photographs as if they belonged to the
// entry. Every candidate therefore declares whether the picture is the entry's own or a
// stand-in, and a stand-in is never printed on an entry again: SolutionCard draws the
// entry's facts instead (see RecordDrawnPlate).
//
// The test covers both ways a stand-in gets in. It is a category picture the card fell back
// to, or it is one of the stock addresses the record already knows by heart — including the
// ones that were once saved into an entry's own image_url, which is the sneakiest case: the
// entry looked as though it had a photograph of its own and did not.
const STOCK_HOSTS = /^https:\/\/(images\.unsplash\.com|source\.unsplash\.com)\//i;
const KNOWN_STOCK = Object.values(IMAGES);

const isBorrowed = (candidate) => {
  if (!candidate) return true;
  if (candidate.illustrative) return true;
  const src = candidate.src || '';
  return STOCK_HOSTS.test(src) || KNOWN_STOCK.includes(src);
};

export default function useRecordImage(entry, { entryOnly = false, compact = false, noDrawing = false } = {}) {
  const [failed, setFailed] = useState([]);
  // A screen that has its own answer for the drawing — the wire prints it with the hand that
  // made it, as a door — asks for the entry's own photograph alone.
  const drawing = useDrawingForEntry(noDrawing ? null : entry?.id);
  const cover = window.matchMedia('(max-width: 639px)').matches ? RECORD_COVER_SCREEN : IMAGES.cover;
  const category = compact || entry?.entry_type === 'solution' ? CATEGORY_IMAGE(entry.category) : null;
  const candidates = [
    entry?.image_url && { src: entry.image_url, credit: entry.image_credit, illustrative: false },
    // ── A DRAWING MADE ABOUT THIS ENTRY IS THE ENTRY'S OWN PICTURE ───────────────
    // Brian, 2 December: "if we have no image we can use the coolasfuck cartoons instead."
    // Only where a hand actually drew about this entry — the join a keeper makes on the
    // wall — so nothing is ever borrowed from one subject to decorate another. It stands
    // above the record's own artwork because it is not a stand-in: it was made for this
    // entry, and the credit under it names the hand that made it.
    drawing?.image_url && {
      src: drawing.image_url,
      credit: `${drawing.artist_name} · drawn about this entry`,
      illustrative: false,
    },
    // ── A PHONE CARD KEEPS ITS NET ────────────────────────────────────────────────
    // Brian, 1 December: "why image mangrove missing but when click it see it?" Because
    // the entry page kept a fallback and the phone card did not. The entry's own picture
    // was a stock address that had since been deleted from Unsplash, so the card tried it,
    // failed, and — with the subject's picture deliberately excluded here — had nothing
    // left to draw and printed an empty frame. The entry page tried the same dead address,
    // fell through to the subject's own drawing, and showed a picture. One rule, two
    // answers, which is always the fault.
    //
    // So the subject's picture is a candidate on a phone card too, exactly as it is on the
    // entry: the entry's own photograph first, the subject's drawing behind it. A dead
    // address now costs the card its photograph and nothing else.
    !entryOnly && category && {
      src: category,
      // The credit describes the picture that is actually there. It used to name Unsplash
      // for everything that was not the mangroves drawing, which was true while the pool
      // was stock and became a lie the moment the stock addresses stopped being printed:
      // a drawing made for the record would have been credited to a library it never met.
      credit: STOCK_HOSTS.test(category) ? 'Illustrative photograph · Unsplash' : 'Illustration · generated for the record',
      illustrative: true,
    },
    !entryOnly && !compact && { src: cover, credit: 'Cover artwork · painted for the record', illustrative: true },
  ]
    // ── NOTHING BORROWED IS PRINTED ────────────────────────────────────────────────
    // Brian, 1 December: "maybe the other side allows us to pull images but wouldn't want
    // to be doing anything wrong." The licence does allow it, so nothing unlawful was
    // happening — but a stock photograph sitting above an entry reads as evidence of that
    // entry, and it is not. It is a picture of somewhere else, and without an Unsplash key
    // the record cannot even name the hand that made it, so the honest version of that
    // credit is out of reach. The record has a drawing of its own for every subject, so a
    // stock address is dropped here and the entry wears its own mark instead.
    //
    // A render rule, never a deletion: the addresses stay on the entries, so a photograph
    // that arrives with a permission and a photographer's name can come back in one line.
    .filter(Boolean)
    .filter(candidate => !STOCK_HOSTS.test(candidate.src));
  const image = candidates.find(candidate => !failed.includes(candidate.src));
  // ── WHICH PICTURE THIS IS ──────────────────────────────────────────────────────
  // Brian, 3 December: "why cartoons not tied coolasfuck bro, can't say drawn about this
  // entry." The join was there and the words were there, but the words were nine pixels of
  // uppercase in a credit line under the picture, which is where a reader looks for who took
  // a photograph and not for what the picture is. So the card is told, plainly, when the
  // picture it is showing is a hand's answer to this entry rather than a photograph of it.
  const drawnAbout = Boolean(drawing?.image_url) && image?.src === drawing.image_url;
  return {
    ...image,
    drawnAbout,
    borrowed: isBorrowed(image),
    // A stock address is not a photograph of this entry, so it is never called one: the
    // card says the record holds no photograph of its own, which is the truth, rather than
    // "unavailable", which would blame a fault on a picture that was never ours to show.
    missingLabel: entry?.image_url && !STOCK_HOSTS.test(entry.image_url) ? 'Photograph unavailable' : 'No photograph supplied',
    label: image?.src === cover || image?.src === IMAGES.mangroves ? 'Record artwork' : 'Illustrative photograph',
    onError: () => {
      if (image) setFailed(previous => previous.includes(image.src) ? previous : [...previous, image.src]);
    },
  };
}