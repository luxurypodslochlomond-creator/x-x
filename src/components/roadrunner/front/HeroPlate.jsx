import React from 'react';
import useNarrow from '@/components/roadrunner/useNarrow';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE PLATE THE ARTWORK HANGS ON ──────────────────────────────────────────
// Brian, 29 December: "full load it doesn't hit me bro". He was right, and half of that was
// never the drawing — it was the frame. A picture of the machine sat in an 820px square in
// the middle of a 1900px desk, which is a postcard pinned to a wall: nothing about it could
// land, however good the painting was.
//
// So the artwork is the page now, not a box on it. Full bleed to the edges of the glass, tall
// enough to fill the first screen on a desk, and squared off only on a handset where the width
// is the whole of what there is. The plate carries no decoration of its own: no border, no
// rounded corner, no shadow, no gradient. It is a sheet of paper with a picture on it, and the
// only type beneath is the works plate — the number and what it was made with, in the machine's
// own small capitals, the way a print is signed.
//
// The picture itself is passed in. Nothing here knows how it was made, because the argument
// about how it was made belongs to the picture and not to the frame.
export default function HeroPlate({ src, alt, medium, number = 'RR 001' }) {
  const narrow = useNarrow(760);
  const { t } = useRoadrunnerLanguage();

  return (
    <figure className="rr-hero-plate">
      <div className="rr-hero-plate-frame">
        <img src={src} alt={alt || t('The Roadrunner 19')} className="rr-hero-plate-art" />
      </div>

      <figcaption className="rr-hero-plate-foot">
        <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: RR.faint }}>
          {number}
        </span>
        {medium ? (
          <span
            style={{
              fontFamily: mono,
              fontSize: 9,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: RR.dim,
              border: '1px solid rgba(255,255,255,0.28)',
              padding: '4px 8px',
              transform: 'rotate(-1.4deg)',
            }}
          >
            {t(medium)}
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}