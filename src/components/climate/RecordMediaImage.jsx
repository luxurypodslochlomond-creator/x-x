import React, { useState } from 'react';

// ── A PICTURE ARRIVES. IT DOES NOT ANNOUNCE ITSELF. ───────────────────────────
// This used to print "Loading image…" on a bare bone block for every photograph on
// the record until the bytes landed. On a desk with fast wifi that is a flicker
// nobody notices. On a phone on a train it is the first thing a reader sees, on
// every picture, and a page covered in small beige boxes saying "Loading image…"
// does not read as a record of the world — it reads as a broken website.
//
// So the words are gone from the screen and kept for the screen reader, and the
// picture now fades up over a quarter of a second instead of snapping into place.
// The frame is unchanged: whatever bone the caller puts behind it still holds the
// space, so nothing on the page moves when a photograph lands.
export default function RecordMediaImage({ image, alt = '', priority = false, unobscured = false, className = '', imageClassName = '' }) {
  const [loaded, setLoaded] = useState('');
  const waiting = loaded !== image.src;

  // A picture already in the browser's cache can finish before React attaches its
  // handler, which would leave it at zero opacity for ever. Asking the element
  // whether it is already complete closes that hole.
  const settle = (el) => {
    if (el?.complete && loaded !== image.src) setLoaded(image.src);
  };

  return (
    <span className={`relative block ${className}`} aria-busy={waiting}>
      <span role="status" className="sr-only">{waiting ? 'Loading image' : ''}</span>
      {waiting && unobscured && (
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 h-0.5 bg-record-mark" />
      )}
      <img
        key={image.src}
        ref={settle}
        src={image.src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchpriority={priority ? 'high' : 'auto'}
        decoding="async"
        onLoad={() => { setLoaded(image.src); image.onLoad?.(); }}
        onError={image.onError}
        style={{ opacity: waiting ? 0 : 1, transition: 'opacity 240ms ease-out' }}
        className={imageClassName}
      />
    </span>
  );
}