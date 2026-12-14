import React from 'react';
import { Link } from 'react-router-dom';
import RoadrunnerMasthead from './RoadrunnerMasthead';
import RoadrunnerInstall from './RoadrunnerInstall';
import useNarrow from './useNarrow';
import { SiteLanguageProvider } from '@/components/shared/SiteLanguage';
import { RR } from './roadrunnerBrand';
import { mono } from './roadrunnerUi';

// The piece that actually translates. Without it the door in the gantry saved a choice and
// changed nothing — which is exactly what it looked like: a door opening onto the same room.
const SiteTranslator = React.lazy(() => import('@/components/shared/SiteTranslator'));

// Roadrunner's own shop. Its own masthead, its own marks, its own foot, and a way
// back out that is one tap — so a haulier never has to find his book inside another
// product's menu, and never has to hunt for the door out of it either.
export default function RoadrunnerShell({ current, children }) {
  const narrow = useNarrow(760);

  return (
    // The tongue door in the gantry reads and writes the platform's one language choice.
    // Without this provider it would save nothing at all — a door painted on a wall.
    <SiteLanguageProvider>
    <React.Suspense fallback={null}>
      <SiteTranslator />
    </React.Suspense>
    <div style={{ background: RR.slate, minHeight: '100vh', color: RR.bone }}>
      <RoadrunnerMasthead current={current} narrow={narrow} />

      {/* The book can be saved to the phone as its own app — its own amber icon, its
          own full-screen window, no browser around it. */}
      <RoadrunnerInstall />

      {children}

      <div style={{ borderTop: `1px solid ${RR.steel}` }}>
        <div
          style={{
            maxWidth: 1160,
            margin: '0 auto',
            padding: narrow ? '16px 13px 28px' : '20px 18px 32px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontFamily: mono, fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: RR.amberDim }}>
            <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true">
              <rect width="12" height="12" fill={RR.saltire} />
              <path d="M0 0 L12 12 M12 0 L0 12" stroke="#ffffff" strokeWidth="2.6" />
            </svg>
            roadrunner · haulage invoicing
          </span>

          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <Link to="/RoadrunnerTerms" style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.14em', color: RR.faint, textDecoration: 'none' }}>
              the conditions
            </Link>
            <Link to="/" style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.14em', color: RR.faint, textDecoration: 'none' }}>
              ← back to UF51
            </Link>
          </div>
        </div>
      </div>
    </div>
    </SiteLanguageProvider>
  );
}