import React from 'react';
export default function GoalDrawing({ piece, goal, onOpen }) {
  const reading = goal.drawings.find(({ title }) => title === piece.title);
  return <li className="promise-reading">
    <figure className="promise-reading-figure">
      {piece.display_image_url && <button type="button" className="promise-reading-art" onClick={onOpen} aria-label={`Open ${piece.title || 'the drawing'} by ${piece.artist_name} full size`}>
        <img src={piece.display_image_url} alt={piece.title || `Drawing by ${piece.artist_name}`} loading="lazy" decoding="async" />
        <span>Open drawing full size ↗</span>
      </button>}
      <figcaption>{piece.credit || piece.artist_name}{piece.origin ? ` · ${piece.origin}` : ''}</figcaption>
    </figure>
    <div className="promise-reading-words">
      <div><h4 className="promise-reading-title">{piece.title || piece.artist_name}</h4><p className="promise-reading-artist">{piece.artist_name}</p></div>
      <div className="promise-reading-claim">
        <p className="promise-reading-label">{reading?.why ? 'The record’s reading' : 'The sender’s choice'}</p>
        <p>{reading?.why || 'Offered for this goal by the sender. Not the record’s reading.'}</p>
      </div>
      {piece.for_line && <div className="promise-reading-quote"><p className="promise-reading-label">The artist’s words</p><blockquote>{piece.for_line}</blockquote></div>}
    </div>
  </li>;
}