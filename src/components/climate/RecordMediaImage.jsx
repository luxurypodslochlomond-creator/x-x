import React, { useState } from 'react';

// The image stays visible while decoding; loading is never an empty beige box.
export default function RecordMediaImage({ image, alt = '', priority = false, className = '', imageClassName = '' }) {
  const [loaded, setLoaded] = useState('');
  const waiting = loaded !== image.src;
  return (
    <span className={`relative block ${className}`} aria-busy={waiting}>
      {waiting && <span role="status" className="pointer-events-none absolute inset-0 grid place-items-center bg-record-bone px-2 text-center font-body text-xs leading-relaxed text-record-muted">Loading image…</span>}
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