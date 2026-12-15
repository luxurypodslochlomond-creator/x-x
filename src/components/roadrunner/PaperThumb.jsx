import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { RR } from './roadrunnerBrand';

// A paper you can see is a paper you can check. A photograph of a signed POD looks like
// nothing but a filename until you open it, so it is shown as a print — the picture with
// a white edge round it, the way a photograph of a docket actually looks on a dash — and
// anything that is not a picture is shown as a sheet with a folded corner and ink on it.
// Either way the eye lands on paper, not on a grey tile.
const IMAGE = /\.(png|jpe?g|webp|gif|bmp)$/i;

export default function PaperThumb({ doc }) {
  const isImage = IMAGE.test(doc?.name || '');
  const [url, setUrl] = useState(null);

  useEffect(() => {
    if (!isImage || !doc?.file_uri) return undefined;
    let alive = true;
    base44.integrations.Core.CreateFileSignedUrl({ file_uri: doc.file_uri, expires_in: 3600 })
      .then(({ signed_url }) => {
        if (alive) setUrl(signed_url);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [doc?.file_uri, isImage]);

  // The whole sheet, never a crop of its middle: a docket trimmed to a tile is a docket
  // you cannot recognise, and recognising it is the only job this small picture has.
  if (isImage && url) {
    return (
      <img
        src={url}
        alt={doc.name}
        style={{
          width: 44,
          height: 54,
          objectFit: 'contain',
          flexShrink: 0,
          background: '#FFFFFF',
          border: `3px solid ${RR.paper}`,
          boxShadow: '0 1px 3px rgba(0,0,0,0.4)',
        }}
      />
    );
  }

  return (
    <span style={{ width: 44, height: 54, flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width="34" height="42" viewBox="0 0 34 42" aria-hidden="true">
        <path d="M2 1h22l8 8v32H2z" fill={RR.paper} stroke={RR.hair} strokeWidth="1" />
        <path d="M24 1v8h8" fill={RR.hair} />
        <path d="M7 17h18M7 22h18M7 27h12" stroke={RR.muted} strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
      </svg>
    </span>
  );
}