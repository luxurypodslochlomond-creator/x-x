import React, { useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { GOALS } from '@/components/climate/cartoons/cartoonGoals';
import PromiseGalleryFrame from '@/components/climate/cartoons/PromiseGalleryFrame';
import usePromiseGallerySeams from '@/components/climate/cartoons/usePromiseGallerySeams';
import '@/components/climate/cartoons/promise-gallery.css';

const slots = ['cocktail', 'headlight', 'portrait', 'aloe', 'wheel'];
const titles = [...new Set(GOALS.flatMap(goal => goal.drawings.map(drawing => drawing.title)))];
export default function PromiseGallery({ visible }) {
  const root = useRef(null);
  const gallery = useQuery({
    queryKey: ['cartoon-wall', 'promise-gallery', titles], enabled: visible,
    queryFn: () => base44.entities.ClimateCartoon.filter({
      status: 'published', image_url: { $exists: true, $ne: '' },
      $or: [{ title: { $in: titles } }, { goal: { $in: GOALS.map(goal => goal.n) } }],
    }, { sort: '-created_date', limit: 5 }),
    staleTime: 5 * 60 * 1000,
  });
  usePromiseGallerySeams(root, gallery.isSuccess);
  return <section className="promise-gallery g11-section" aria-label="Drawings connected to the goals">
    <div className="g11-container" ref={root}>
      {gallery.isPending && <p role="status">Opening the original drawings…</p>}
      {gallery.isError && <p role="alert">The drawings could not be opened. <button type="button" className="underline" onClick={() => gallery.refetch()}>Try again</button></p>}
      {gallery.isSuccess && <div className="g11-stage" data-count={gallery.data.items.length}>
        {gallery.data.items.map((piece, index) => <PromiseGalleryFrame key={piece.id} piece={piece} slot={slots[index]} />)}
      </div>}
      {gallery.isSuccess && !gallery.data.items.length && <p>No published drawings are connected to the goals yet. <a href="#cartoon-your-turn">Offer a drawing</a>.</p>}
    </div>
  </section>;
}