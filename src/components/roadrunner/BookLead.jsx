import React from 'react';
import { Link } from 'react-router-dom';
import { RR } from './roadrunnerBrand';
import { condensed, mono } from './roadrunnerUi';
import { ArchiveMark } from './RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── WHAT THIS PLACE IS ────────────────────────────────────────────────────────
// You could arrive at the book and be shown three figures with no word about what
// they were figures of. A masthead says the name and a name is not an explanation,
// so the top of the book says it in one line and then stops talking: what it is,
// what it does, and what comes out of the other end. Two lines, no more — this is a
// sign at the entrance to a yard, not the front of a magazine.
//
// Underneath it is the drawer, because the figures are money and the book is more than
// money: the papers are what get a haulier paid and get him through a border, and they
// have to be findable months later. That door is here rather than in a menu, because
// "where does it all go?" is the second question anybody asks.
//
// The edge is a lit tube rather than a border, because a border is what a document
// has and a tube is what a sign has.
export default function BookLead({ narrow }) {
  const { t } = useRoadrunnerLanguage();

  // ── ON A PHONE THIS IS ONE LINE ──────────────────────────────────────────────
  // A headline, a sentence and a drawer door is three things to read before you have
  // seen a single figure, on the smallest screen in the yard. The rail above already
  // carries the archive, so the door here was a second door to the same room. It is one
  // line on a handset — what this is — and then it gets out of the way.
  if (narrow) {
    return (
      <div style={{ display: 'flex', gap: 9, alignItems: 'stretch', marginBottom: 16 }}>
        <div
          aria-hidden
          style={{ width: 3, flexShrink: 0, borderRadius: 2, background: RR.neon, boxShadow: `0 0 10px ${RR.glow}` }}
        />
        <div
          style={{
            fontFamily: condensed,
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: '0.12em',
            lineHeight: 1.4,
            textTransform: 'uppercase',
            color: RR.amberDim,
          }}
        >
          {t('every load you drove, priced — out as a pdf')}
        </div>
      </div>
    );
  }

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
        <Link
          to="/RoadrunnerArchive"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 7,
            marginTop: 11,
            paddingBottom: 3,
            borderBottom: `1px solid ${RR.steel}`,
            textDecoration: 'none',
            fontFamily: mono,
            fontSize: 9.5,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: RR.amberDim,
          }}
        >
          <ArchiveMark size={12} tone={RR.amberDim} />
          {t('the archive — everything kept')}
        </Link>
      </div>
    </div>
  );
}