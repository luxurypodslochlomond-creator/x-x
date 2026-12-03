import React from 'react';
import { Link } from 'react-router-dom';
import { cartoonSlug } from '@/components/climate/cartoons/cartoonSlug';
import cartoonImageSource from '@/components/climate/cartoons/cartoonImageSources';

export default function PromiseGalleryFrame({ piece, slot }) {
  const title = piece.title || piece.artist_name;
  const credit = [piece.artist_name, piece.credit, piece.origin].filter(Boolean).join(' · ');
  const description = `${title} · ${credit}`;
  return <Link className="g11-item" data-slot={slot} to={`/w/${cartoonSlug(piece)}`} title={description} aria-label={`Open drawing: ${description}`}>
    <div className="g11-photo"><img src={cartoonImageSource(piece)} alt={title} loading="lazy" decoding="async" /></div>
    <div className="g11-caption"><p>{title}</p><p>{credit}</p></div>
  </Link>;
}