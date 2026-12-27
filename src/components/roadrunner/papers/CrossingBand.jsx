import React from 'react';
import { Link } from 'react-router-dom';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import VehicleLamp from '@/components/roadrunner/trucks/VehicleLamp';
import { ALL_PAPERS, CROSSING_COUNT, readHeld } from '@/components/roadrunner/papers/crossingSet';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── ON THE FIRST SCREEN, UNDER THE MOTOR ─────────────────────────────────────
// Brian, 27 December: "needs to be there in first image by driver or overt or whatever bro".
// A man going over the water should not have to go looking for the set before he can see how
// much of it he has. So the lamp is on the yard itself, directly under the painting, before
// anything else on the page — one lamp, one count, one tap.
//
// It says the number held only when he has held something. A stranger arriving at the yard with
// an empty phone should not be met by "0 of 19" — that is a fault light on a product he has not
// started yet, and it says nothing true about anything.
export default function CrossingBand() {
  const { t } = useRoadrunnerLanguage();
  const held = readHeld();
  const count = ALL_PAPERS.filter((paper) => held[paper.key]).length;
  const every = count === CROSSING_COUNT;

  return (
    <section style={{ maxWidth: 580, margin: '0 auto', padding: '0 1.1rem 0.6rem' }}>
      <Link
        to="/roadrunner/crossing"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 11,
          textDecoration: 'none',
          background: RR.bone,
          border: `1px solid ${RR.hair}`,
          borderLeft: `3px solid ${RR.birdEmber}`,
          borderRadius: 3,
          padding: '11px 13px',
          color: RR.ink,
        }}
      >
        <VehicleLamp state={every ? 'clear' : count ? 'soon' : 'unset'} size={15} />
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: 'block', fontFamily: mono, fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: RR.birdEmber, fontWeight: 700 }}>
            {t('over the water')}
          </span>
          <span style={{ display: 'block', fontFamily: condensed, fontSize: 15, fontWeight: 800, letterSpacing: '0.02em', marginTop: 2 }}>
            {count ? t('{n} of {m} held', { n: count, m: CROSSING_COUNT }) : t('{n} papers, one list', { n: CROSSING_COUNT })}
          </span>
        </span>
        <span aria-hidden style={{ fontFamily: condensed, fontSize: 15, fontWeight: 800, color: RR.birdEmber }}>→</span>
      </Link>
    </section>
  );
}