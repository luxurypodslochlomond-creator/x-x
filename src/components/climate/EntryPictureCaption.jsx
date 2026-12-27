import React from 'react';
import { Link } from 'react-router-dom';
import { cartoonSlug } from '@/components/climate/cartoons/cartoonSlug';

export default function EntryPictureCaption({ picture }) {
  return (
    <div className="border-t border-record-ink/20 bg-record-paper px-3 py-2 text-sm leading-relaxed text-record-ink">
      <p className="font-bold">{picture.mediaType === 'drawing' ? 'Drawing about this entry · not a photograph' : 'Entry photograph'}</p>
      <p className="text-record-muted">{picture.credit}</p>
      {picture.mediaType === 'drawing' && <>
        <Link to={`/w/${cartoonSlug(picture)}`} className="inline-flex min-h-11 items-center font-bold text-record-red underline underline-offset-4">{picture.caption} →</Link>
        {picture.for_line && <p className="mt-1">“{picture.for_line}”</p>}
      </>}
    </div>
  );
}