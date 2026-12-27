import React from 'react';
import useNarrow from '@/components/roadrunner/useNarrow';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── ONE HEAD, ON EVERY PAGE OF THE PRODUCT ───────────────────────────────────
// Brian, 15 December: "in the rules can we say what we are... and why don't all over
// places and sizing as well". He was reading three pages that each introduced themselves
// in a different voice at a different size: the papers at twenty, the conditions at
// twenty-one, the drivers' page at thirty-three in another face entirely. Three pages of
// one product, and not one of them said what the product is.
//
// So there is one head, and it does three things in this order: the word on the door that
// opened it, in the ticket's own narrow capitals, at one size on every page; then the
// sentence that says what this thing is, the same sentence everywhere, because a product
// that describes itself differently in every room does not have a description; then the
// page's own line. Nothing else gets to introduce a page.
const INKS = {
  cab: { title: RR.bone, body: 'rgba(245,242,234,0.86)', line: RR.amberDim, rule: RR.neon, glow: `0 0 10px ${RR.glow}, 0 0 24px ${RR.glowWide}` },
  paper: { title: RR.ink, body: 'rgba(18,19,15,0.84)', line: '#8C5A1E', rule: '#D2451E', glow: 'none' },
};

export default function RoadrunnerPageHead({ Mark, title, standfirst, tone = 'cab' }) {
  const narrow = useNarrow(760);
  const { t } = useRoadrunnerLanguage();
  const ink = INKS[tone] || INKS.cab;
  return (
    <header className="rrf-room-heading" style={{ display: 'flex', gap: narrow ? 11 : 14, marginBottom: narrow ? 18 : 26 }}>
      <div aria-hidden style={{ width: 3, flexShrink: 0, borderRadius: 2, background: ink.rule, boxShadow: ink.glow }} />
      <div style={{ minWidth: 0 }}>
        <h1 style={{ display: 'flex', alignItems: 'center', gap: 9, margin: 0 }}>
          {Mark ? <Mark size={narrow ? 17 : 20} tone={ink.line} /> : null}
          <span
            style={{
              fontFamily: condensed,
              fontSize: narrow ? 21 : 26,
              fontWeight: 800,
              letterSpacing: '0.02em',
              lineHeight: 1.1,
              textTransform: 'uppercase',
              color: ink.title,
            }}
          >
            {t(title)}
          </span>
        </h1>
        {/* ── WHAT WE ARE ──
            Not a slogan and not a feature list: the plainest true sentence about the
            thing, printed under the title of every page so a man who lands in the middle
            of the product knows what he is standing in without going back to the yard. */}
        <div className="rrf-room-caption" style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.14em', lineHeight: 1.7, textTransform: 'uppercase', color: ink.line, marginTop: 8 }}>
          {t('a book for keeping your own jobs, and turning them into invoices')}
        </div>
        {standfirst ? (
          <p className="rrf-room-standfirst" style={{ margin: '11px 0 0', fontFamily: condensed, fontSize: narrow ? 15.5 : 17, lineHeight: 1.6, color: ink.body, maxWidth: '52ch' }}>
            {t(standfirst)}
          </p>
        ) : null}
      </div>
    </header>
  );
}