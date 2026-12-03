import React from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';

export default function NewsSourcePlate({ entry, to, photo, lead = false }) {
  const className = `${lead ? 'news-lead-plate' : 'news-row-thumb'} news-source-plate`;
  const image = <><img src={photo.src} alt={photo.isFilm ? `Source film thumbnail: ${entry.headline}` : entry.headline} loading={lead ? 'eager' : 'lazy'} decoding="async" onError={photo.onError} />{photo.isFilm && <span className="news-film-mark" aria-hidden="true"><Play size={18} fill="currentColor" /> Source film</span>}</>;
  return <figure>
    {to ? <Link to={to} className={className} aria-label={`Read ${entry.headline}`}>{image}</Link> : <span className={className}>{image}</span>}
    {(photo.credit || photo.isFilm) && <figcaption className="news-credit">
      {photo.isFilm ? <><a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer">Watch source film · {entry.source_name} ↗</a>{entry.image_credit && <span className="news-drawing-copyright">{entry.image_credit}</span>}</> : photo.credit}
    </figcaption>}
  </figure>;
}