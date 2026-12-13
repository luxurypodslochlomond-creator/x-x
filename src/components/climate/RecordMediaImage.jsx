import React, { useState } from 'react';

// The image stays visible while decoding; loading is never an empty beige box.
export default function RecordMediaImage({ image, alt = '', priority = false, className = '', imageClassName = '' }) {
  const [loaded, setLoaded] = useState('');
  const waiting = loaded !== image.src;
  return (
    <span className={`relative block ${className}`} aria-busy={waiting}>
      {waiting && <span role="status" className="pointer-events-none absolute inset-x-0 top-0 z-10 h-0.5 bg-record-mark"><span className="sr-only">Loading image…</span></span>}
      <img
        key={image.src}
        src={image.src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchpriority={priority ? 'high' : 'auto'}
        decoding="async"
        onLoad={() => { setLoaded(image.src); image.onLoad?.(); }}
        onError={image.onError}
        className={imageClassName}
      />
    </span>
  );
}