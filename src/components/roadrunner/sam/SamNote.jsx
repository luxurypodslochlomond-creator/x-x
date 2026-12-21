import React from 'react';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed, mono, label } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── ONE OF HIS NOTES, ANSWERED ────────────────────────────────────────────────
// His words first and set larger than anything else on the plate, because it is his note and
// paraphrasing a man's own sentence back at him is how you lose him. Then a lamp that says
// where the book stands on it, then the plain account of what is there and what is next.
const INKS = {
  green: { lamp: '#2E7D5B', word: '#2E7D5B' },
  amber: { lamp: '#B87614', word: '#8C5A1E' },
  red: { lamp: '#C1121F', word: '#C1121F' },
};

export default function SamNote({ note }) {
  const { t } = useRoadrunnerLanguage();
  const ink = INKS[note.lamp] || INKS.amber;

  return (
    <section
      style={{
        borderTop: `1px solid ${RR.hair}`,
        padding: '18px 0 20px',
        display: 'grid',
        gridTemplateColumns: '34px 1fr',
        gap: 12,
      }}
    >
      <div style={{ fontFamily: mono, fontSize: 12, letterSpacing: '0.1em', color: RR.muted, paddingTop: 4 }}>
        {String(note.n).padStart(2, '0')}
      </div>

      <div style={{ minWidth: 0 }}>
        <p
          style={{
            margin: 0,
            fontFamily: condensed,
            fontSize: 18,
            fontWeight: 800,
            lineHeight: 1.3,
            letterSpacing: '0.01em',
            color: RR.ink,
          }}
        >
          {t(note.his)}
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: 7, margin: '9px 0 11px' }}>
          <span
            aria-hidden
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: ink.lamp,
              boxShadow: `0 0 0 2px rgba(18,19,15,0.08), 0 0 10px ${ink.lamp}66`,
              flexShrink: 0,
            }}
          />
          <span style={{ ...label, color: ink.word, fontSize: 10.5 }}>{t(note.state)}</span>
        </div>

        <p style={{ margin: 0, fontFamily: condensed, fontSize: 15.5, lineHeight: 1.6, color: 'rgba(18,19,15,0.82)' }}>
          {t(note.today)}
        </p>

        {note.next ? (
          <p style={{ margin: '10px 0 0', fontFamily: condensed, fontSize: 15.5, lineHeight: 1.6, color: 'rgba(18,19,15,0.62)' }}>
            <span style={{ fontFamily: mono, fontSize: 10.5, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8C5A1E', marginRight: 8 }}>
              {t('next')}
            </span>
            {t(note.next)}
          </p>
        ) : null}
      </div>
    </section>
  );
}