import React from 'react';
import RecordDrawnPlate from '@/components/climate/RecordDrawnPlate';
import RecordMediaImage from '@/components/climate/RecordMediaImage';

// Only a picture saved with the entry is shown. An illustrative image says so;
// a missing or failed image leaves a text entry, never an enlarged navigation mark.
// The frame's shape is a prop because the record holds its pictures in a mosaic now: one big,
// two small, one wide. A single fixed ratio made every plate the same block and left the gaps
// between them doing the talking. 16/10 stays the default, so every other caller is unchanged.
//
// ── A CARD WITH NO PICTURE IS NOT AN EMPTY CARD ────────────────────────────────
// Brian, 3 December: "noticed some images are blank." They were: this returned nothing when
// an entry had no photograph of its own and no hand had drawn about it yet, so the mosaic on
// the record's own home page — and the rooms that use the same card — carried slots with no
// picture at all, and a reader met a hole where the record's face should be. Eight published
// entries stood like that, including the Loch Craignish seagrass days and the Manchester
// urban forest.
//
// The record already knows how to draw one of these: the plate that sets the subject, the
// place and how well the claim stands, which the entry page and the list rows have worn for
// weeks. It is given here too, whenever the caller hands over the entry itself. No
// photograph is invented and nothing is borrowed from somewhere else — the card simply stops
// being blank. Callers that hold only a picture are unchanged.
export default function RecordEntryPicture({ image, entry = null, className = '', priority = false, ratio = '16/10' }) {
  if (!image?.src && !entry) return null;
  if (!image?.src) {
    return (
      <figure className={`min-w-0 ${className}`}>
        <span className="block w-full overflow-hidden">
          <RecordDrawnPlate entry={entry} ratio={ratio.replace('/', ' / ')} />
        </span>
      </figure>
    );
  }
  return (
    <figure className={`min-w-0 ${className}`}>
      {/* The art is shown whole, never cropped to fill the frame. object-cover was the one
          word that lost a picture's cool: a drawing was being trimmed to fit furniture it
          was not drawn for. See the note in record-reading.css.

          ── BUT WHOLE IS NOT THE SAME AS SITTING ON A BARE BAND ────────────────────
          A picture whose shape is not the frame's was left on bare bone above and below
          it, and on a phone those two bands are the difference between a photograph and
          an image that has failed to load. So the frame now carries a blurred copy of the
          picture itself underneath. Nothing is cropped — the picture is still shown whole,
          in the middle, at its own shape — and there is no beige anywhere. The bed costs
          one extra paint of a file the browser already has, because it is the same file. */}
      <div className="record-picture-frame relative overflow-hidden bg-record-bone" style={{ aspectRatio: ratio }}>
        <img
          src={image.src}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-45 blur-xl"
        />
        <RecordMediaImage image={image} priority={priority} className="absolute inset-0 h-full w-full" imageClassName="h-full w-full object-contain" />
      </div>
      {/* The stamp that said "drawn about this entry" came off with the drawings themselves:
          no drawing stands in this frame any more, so there is nothing here to announce. The
          drawings are printed beside the entry, on its own page, credited to the hand. */}
      <figcaption className="record-picture-credit mt-1.5 text-[11px] leading-relaxed text-record-muted">
        {image.borrowed && <span>{image.label} · </span>}
        {image.credit || 'Image credit not supplied'}
      </figcaption>
    </figure>
  );
}