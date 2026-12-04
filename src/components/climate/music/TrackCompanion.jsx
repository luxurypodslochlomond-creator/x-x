import React, { useState } from 'react';

export default function TrackCompanion({ track }) {
  const [imageFailed, setImageFailed] = useState(false);
  if (!track.cover_url && !track.lyric && !track.statement) return null;
  return <aside className="music-track-companion" aria-label="The artist’s picture and words">
    {track.cover_url && !imageFailed && <figure className="music-track-cover">
      <img src={track.cover_url} alt={`Artwork for ${track.title}, given by ${track.artist_name}`} loading="lazy" decoding="async" onError={() => setImageFailed(true)} />
      <figcaption>Picture given by {track.artist_name}</figcaption>
    </figure>}
    {imageFailed && <p className="music-companion-note">The artwork could not be loaded.</p>}
    {track.statement && <div className="music-track-statement">
      <h3>The artist’s own words</h3>
      <p className="music-artist-text" translate="no">{track.statement}</p>
    </div>}
    {track.lyric && <section className="music-track-lyrics" aria-label={`Lyrics to ${track.title}`}>
      <h3>The words, as the artist wrote them</h3>
      <div className="music-lyric-text" translate="no">{track.lyric}</div>
      <p className="music-companion-note">Words supplied with this piece. No invented timings, no rewritten lines.</p>
    </section>}
  </aside>;
}