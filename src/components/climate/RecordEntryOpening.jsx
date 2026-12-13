import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import RecordEntryHeroPlate from '@/components/climate/RecordEntryHeroPlate';
import RecordKindChip from '@/components/climate/RecordKindChip';
import { cartoonSlug } from '@/components/climate/cartoons/cartoonSlug';
import cartoonImageSource from '@/components/climate/cartoons/cartoonImageSources';
import useRecordImage from '@/components/climate/useRecordImage';
import RecordMediaImage from '@/components/climate/RecordMediaImage';

// ── HOW AN ENTRY OPENS ─────────────────────────────────────────────────────────
// One opening, three answers, in this order of preference:
//
//   1. The entry's own photograph, whole and sharp, at its own height.
//   2. Where there is no photograph, a drawing somebody made ABOUT this entry — the join a
//      keeper made on the wall, never a cartoon dropped over an entry it was not drawn about.
//      It is labelled in the same breath: a drawing about this entry, by the hand that made
//      it, and not a photograph of the place. That label is the whole difference between a
//      picture that carries the entry and a picture that pretends to be the place.
//   3. Where there is neither, the entry drawn from what the record holds.
//
// ── AND THE TWO CONTROLS, IN THEIR RIGHT ORDER ────────────────────────────────
// Brian, 13 December: "back more prominent than crisis or solution... feels not thought
// about". The way out was a heavy bordered button with a word on it; the kind was a ten-pixel
// label. They have swapped: the kind is solid, bordered and legible at arm's length, and the
// way out is a small quiet square in the corner that says nothing until you need it. The same
// square sits on every answer, so the page never changes its grammar halfway down.
export default function RecordEntryOpening({ record, image, drawing, isSolution, back, backLabel = 'Back' }) {
  const src = image?.src;
  const drawingImage = useRecordImage(drawing ? { ...drawing, image_url: cartoonImageSource(drawing) } : null);

  return (
    <div className="record-detail-image record-media-mount relative overflow-hidden bg-[#f7f1e5]">
      <div className="relative flex min-h-[220px] items-center">
        {src ? (
          <RecordMediaImage image={image} alt={record.title} priority className="w-full" imageClassName="block h-auto max-h-[72vh] w-full object-contain" />
        ) : drawingImage.src ? (
          <Link to={`/w/${cartoonSlug(drawing)}`} className="block w-full" aria-label={drawing.title || `A drawing by ${drawing.artist_name}`}>
            <RecordMediaImage image={drawingImage} alt={drawing.title || `A drawing by ${drawing.artist_name}`} priority className="w-full" imageClassName="block h-auto max-h-[72vh] w-full object-contain" />
          </Link>
        ) : (
          <div className="relative h-72 w-full lg:h-[420px]">
            <RecordEntryHeroPlate entry={record} isSolution={isSolution} />
          </div>
        )}

        {back && (
          <button
            onClick={back}
            aria-label={backLabel}
            title={backLabel}
            className="absolute left-3 top-3 z-10 flex h-10 w-10 items-center justify-center border border-[#141210]/35 bg-[#efe7d6]/95 text-[#141210] transition-colors active:bg-[#e2602a]"
          >
            <ArrowLeft className="h-[18px] w-[18px]" />
          </button>
        )}

        {/* The kind, printed over the picture rather than over the plate's own words: the
            plate already carries its kind in its foot, and two of them on one band would be
            the same fault in the other direction. */}
        {(src || drawingImage.src) && <RecordKindChip isSolution={isSolution} className="absolute bottom-3 left-3 z-10" />}
      </div>

      {/* ── A DRAWING IS NEVER SHOWN WITHOUT SAYING WHAT IT IS ───────────────────
          Janine, 3 December: "when using cartoons, please do not use them without an
          explanation." So the band under it does three things at once: names it as a drawing,
          names the hand that made it and the country it came from, and says outright that it
          is not a photograph of the place. A reader who stops at the picture still leaves
          knowing what they were looking at. */}
      {!src && drawingImage.src && (
        <p className="border-t-2 border-[#141210] bg-[#efe7d6] px-3 py-2 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-[#5a5246]">
          A drawing about this entry · {drawing.artist_name}
          {drawing.country ? ` · ${drawing.country}` : ''} · not a photograph of the place
        </p>
      )}
    </div>
  );
}