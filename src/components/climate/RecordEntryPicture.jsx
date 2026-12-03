import React from 'react';

// Only a picture saved with the entry is shown. An illustrative image says so;
// a missing or failed image leaves a text entry, never an enlarged navigation mark.
// The frame's shape is a prop because the record holds its pictures in a mosaic now: one big,
// two small, one wide. A single fixed ratio made every plate the same block and left the gaps
// between them doing the talking. 16/10 stays the default, so every other caller is unchanged.
export default function RecordEntryPicture({ image, className = '', priority = false, ratio = '16/10' }) {
  if (!image?.src) return null;
  return (
    <figure className={`min-w-0 ${className}`}>
      {/* The art is shown whole, never cropped to fill the frame. object-cover was the one
          word that lost a picture's cool: a drawing was being trimmed to fit furniture it
          was not drawn for. See the note in record-reading.css. */}
      <div className="record-picture-frame relative overflow-hidden bg-record-bone" style={{ aspectRatio: ratio }}>
        <img
          src={image.src}
          alt=""
          loading={priority ? 'eager' : 'lazy'}
          fetchpriority={priority ? 'high' : 'auto'}
          decoding="async"
          onError={image.onError}
          className="absolute inset-0 h-full w-full object-contain"
        />
      </div>
      {/* ── DRAWN ABOUT THIS ENTRY ────────────────────────────────────────────────
          Brian, 3 December: "why cartoons not tied coolasfuck bro, can't say drawn about this
          entry." A picture made about an entry is the strongest thing the record can put on
          a card — somebody read this and answered it in ink — and it was being announced in
          the same nine-pixel grey as a stock photograph's library credit. It gets a stamp
          now, in the record's own ink and bone, and the hand that made it is named under it.
          The stamp never covers the drawing: a picture made about an entry is the last thing
          on this record that should have a label put over its face. */}
      {image.drawnAbout && (
        <p className="record-drawn-about mt-2 inline-block border-2 border-record-ink bg-record-bone px-2 py-1 font-mono text-[9px] font-black uppercase leading-none tracking-[0.16em] text-record-ink">
          Drawn about this entry
        </p>
      )}
      <figcaption className="record-picture-credit mt-1.5 text-[11px] leading-relaxed text-record-muted">
        {image.borrowed && <span>{image.label} · </span>}
        {/* The stamp above already says it was drawn about this entry, so the credit is the
            hand's name alone — saying the same sentence twice under one picture is how a
            page stops sounding like a person wrote it. */}
        {image.drawnAbout
          ? (image.credit || '').replace(/\s*·\s*drawn about this entry$/i, '')
          : (image.credit || 'Image credit not supplied')}
      </figcaption>
    </figure>
  );
}