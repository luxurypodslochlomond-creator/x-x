import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { RR } from './roadrunnerBrand';
import { ClipMark } from './RoadrunnerMarks';

// A paper you can see is a paper you can check. A photograph of a signed POD looks like
// nothing but a filename until you open it, so the picture is shown at the size of a
// thumbnail and the person checking the invoice knows what they are looking at without
// opening five files to find the one they wanted.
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

  if (isImage && url) {
    return (
      <img
        src={url}
        alt={doc.name}
        style={{
          width: 38,
          height: 46,
          objectFit: 'cover',
          borderRadius: 3,
          border: `1px solid ${RR.steel}`,
          flexShrink: 0,
          background: RR.panel,
        }}
      />
    );
  }

  return (
    <div style={{ width: 38, height: 46, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <ClipMark size={15} tone={RR.amberDim} />
    </div>
  );
}