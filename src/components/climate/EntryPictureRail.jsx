import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ClimatePhotoViewer from '@/components/climate/ClimatePhotoViewer';
import EntryPictureImage from '@/components/climate/EntryPictureImage';
import EntryPictureCaption from '@/components/climate/EntryPictureCaption';

export default function EntryPictureRail({ pictures, hasMore }) {
  const rail = useRef(null);
  const [index, setIndex] = useState(0);
  const [enlarged, setEnlarged] = useState(null);
  const at = Math.min(index, pictures.length - 1);
  const go = next => rail.current?.scrollTo({ left: next * rail.current.clientWidth, behavior: 'auto' });
  return (
    <section aria-label="Images with this entry" className="min-w-0 bg-record-paper text-record-ink">
      <div className="flex min-h-11 items-center justify-between gap-2 px-3 text-sm">
        <span aria-live="polite">Image {at + 1} of {pictures.length}{hasMore ? '+' : ''}</span>
        {pictures.length > 1 && <div className="flex gap-1">
          <button type="button" disabled={at === 0} onClick={() => go(at - 1)} aria-label="Previous image" className="grid h-11 w-11 place-items-center disabled:opacity-30"><ChevronLeft size={20} /></button>
          <button type="button" disabled={at === pictures.length - 1} onClick={() => go(at + 1)} aria-label="Next image" className="grid h-11 w-11 place-items-center disabled:opacity-30"><ChevronRight size={20} /></button>
        </div>}
      </div>
      <div ref={rail} dir="ltr" onScroll={event => setIndex(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth))}
        className="record-entry-picture-rail flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain">
        {pictures.map((picture, i) => <EntryPictureImage key={picture.id} picture={picture} onOpen={() => setEnlarged(i)} />)}
      </div>
      <EntryPictureCaption picture={pictures[at]} />
      {enlarged !== null && <ClimatePhotoViewer photos={pictures} startIndex={enlarged} onClose={() => setEnlarged(null)} label="Images with this entry" />}
    </section>
  );
}