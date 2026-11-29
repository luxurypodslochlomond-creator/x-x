import React, { useState } from 'react';

export default function CartoonArtwork({ cartoon, lead = false, linkSource = true }) {
  const source = cartoon.display_image_url || cartoon.image_url;
  const [failedSource, setFailedSource] = useState(null);
  if (failedSource === source) return (
    <div className="comic-artwork-unavailable comic-error-note" role="status">
      <p>The drawing could not be opened here.</p>
      {linkSource && cartoon.source_url && <a href={cartoon.source_url} target="_blank" rel="noopener noreferrer">See “{cartoon.title || cartoon.artist_name}” at its source ↗</a>}
    </div>
  );
  // ── THE FIRST DRAWING GOES FIRST ─────────────────────────────────────────────
  // Every plate on the wall was being asked for at the same priority, so the drawing at the
  // top of the page queued behind the sixteen below it. The lead is now the only one the
  // browser is told to fetch urgently; the rest wait their turn and only arrive when they
  // come into view. It does not make the files smaller — nothing here can — but the wall
  // starts with its first picture instead of with all of them at once.
  return <img src={source} alt={cartoon.title || `A drawing by ${cartoon.artist_name}`}
    className="comic-wall-artwork" loading={lead ? 'eager' : 'lazy'} fetchPriority={lead ? 'high' : 'low'} decoding="async" referrerPolicy="no-referrer" onError={() => setFailedSource(source)} />;
}