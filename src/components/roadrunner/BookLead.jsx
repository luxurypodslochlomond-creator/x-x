import React from 'react';
import { RR } from './roadrunnerBrand';
import { condensed } from './roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── WHAT THIS PLACE IS ────────────────────────────────────────────────────────
// You could arrive at the book and be shown three figures with no word about what
// they were figures of. A masthead says the name and a name is not an explanation,
// so the top of the book says it in one line and then stops talking: what it is,
// what it does, and what comes out of the other end. Two lines, no more — this is a
// sign at the entrance to a yard, not the front of a magazine.
//
// The edge is a lit tube rather than a border, because a border is what a document
// has and a tube is what a sign has.
export default function BookLead({ narrow }) {
  const { t } = useRoadrunnerLanguage();

  return (
    <div style={{ display: 'flex', gap: narrow ? 11 : 13, marginBottom: narrow ? 18 : 24 }}>
      <div
        aria-hidden
        style={{
          width: 3,
          flexShrink: 0,
          borderRadius: 2,
          background: RR.neon,
          boxShadow: `0 0 10px ${RR.glow}, 0 0 24px ${RR.glowWide}`,
        }}
      />
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            fontFamily: condensed,
            fontSize: narrow ? 20 : 24,
            fontWeight: 800,
            letterSpacing: '0.02em',
            lineHeight: 1.1,
            textTransform: 'uppercase',
            color: RR.bone,
          }}
        >
          {t('the book, the papers and the money')}
        </div>
        <div style={{ fontSize: 13, lineHeight: 1.55, color: RR.dim, marginTop: 7, maxWidth: '46ch' }}>
          {t('Every load you drove, priced. The POD clipped to the job. Out as a PDF.')}
        </div>
      </div>
    </div>
  );
}