import React, { Suspense } from 'react';
import { Link, useLocation } from 'react-router-dom';
import useTruckHorn from '@/hooks/useTruckHorn';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import RoadrunnerBird, { birdViewBox } from '@/components/roadrunner/RoadrunnerBird';
import { YARD_DOORS } from '@/components/roadrunner/roadrunnerDoors';
const LanguageButton = React.lazy(() => import('@/components/shared/LanguageButton'));

// The yard's own sign. The bird and the name are up top where a man looks for them,
// and every door on the rail is a mark drawn in this one hand — no borrowed pictures,
// no menu of generic glyphs. UF51 is not on the cab: a haulier opening his own book
// should not be told which building he is standing in.
//
// ── ONE SIGN OVER EVERY DOOR IN THE PRODUCT ──────────────────────────────────
// This header used to belong to the yard and the drivers' page only. The book, the
// papers and the conditions wore a different masthead with different doors, so walking
// from the yard into the book changed the menu and the light, and the product stopped
// looking like itself halfway through. It is the same sign on every page now, standing on
// the record's paper, with the same five doors underneath it and the one you are standing
// in lit. The sheet below it can be paper or a dark cab — the sign does not change.
export default function RoadrunnerPaintedHeader({ title = false, current }) {
  const { t } = useRoadrunnerLanguage();
  const honk = useTruckHorn();
  const { pathname } = useLocation();
  const Name = title ? 'h1' : 'span';
  return (
    <header className="rrf-yard-head">
      <div className="rrf-native-header">
        <Link to="/roadrunner" className="rrf-identity" aria-label="Roadrunner">
          <svg width="34" height="27" viewBox={birdViewBox} aria-hidden="true"><RoadrunnerBird plumage /></svg>
          <div className="rrf-identity-words">
            <Name className="rrf-western rrf-wordmark">{t('Roadrunner')}</Name>
            {/* ── THE STRAPLINE, ON THE YARD ONLY ─────────────────────────────────
                Brian, 15 December: "you think we need coolasfuck tagline?" Yes — one, and
                only where a stranger arrives. The painting is the argument, but a painting
                does not say what is being sold, so the name carries the three words that do:
                your loads, your money, your book. It is on the yard alone, because a
                strapline repeated on every page stops being a strapline and becomes
                furniture — and because a man inside his own book does not need telling. */}
            {title ? <span className="rrf-tagline">{t('your loads · your money · your book')}</span> : null}
          </div>
        </Link>
        <div className="rrf-header-controls">
          <button type="button" onClick={honk} aria-label={t('Honk the horn')} title={t('Give it a honk')} className="rrf-horn">
            <svg width="23" height="23" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h7l7-5v14l-7-5H4zM8 16v5h4v-4M22 10q4 4 0 8M22 6l2-2M22 22l2 2" /></svg>
          </button>
          <Suspense fallback={<span className="rrf-language-space" />}><LanguageButton tone="paper" size={23} /></Suspense>
        </div>
      </div>
      <nav className="rrf-yard-rail" aria-label={t('the yard')}>
        {YARD_DOORS.map(({ key, label, gloss, to, Mark }) => {
          const here = current ? current === key : pathname === to;
          return (
            <Link key={key} to={to} className={here ? 'is-here' : undefined} aria-current={here ? 'page' : undefined}>
              <Mark size={21} tone="currentColor" />
              <span className="rrf-yard-label">{t(label)}</span>
              <span className="rrf-yard-gloss">{t(gloss)}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}