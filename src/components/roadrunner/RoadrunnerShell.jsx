import React from 'react';
import RoadrunnerFooter from '@/components/roadrunner/RoadrunnerFooter';
import RoadrunnerMasthead from './RoadrunnerMasthead';
import RoadrunnerInstall from './RoadrunnerInstall';
import useNarrow from './useNarrow';
import { SiteLanguageProvider } from '@/components/shared/SiteLanguage';
import { RR } from './roadrunnerBrand';
import RoadrunnerLanguage from '@/components/roadrunner/RoadrunnerLanguage';
import RoadrunnerLanguageStatus from '@/components/roadrunner/RoadrunnerLanguageStatus';
import RoadrunnerPaintedHeader from '@/components/roadrunner/RoadrunnerPaintedHeader';
import RoadrunnerPaintedFooter from '@/components/roadrunner/RoadrunnerPaintedFooter';
import '@/components/roadrunner/roadrunner-painted.css';

// Roadrunner's own shop. Its own masthead, its own marks, its own foot, and a way
// back out that is one tap — so a haulier never has to find his book inside another
// product's menu, and never has to hunt for the door out of it either.
export default function RoadrunnerShell({ current, children }) {
  const narrow = useNarrow(760);

  return (
    // The tongue door in the gantry reads and writes the platform's one language choice.
    // Without this provider it would save nothing at all — a door painted on a wall.
    <SiteLanguageProvider>
    <RoadrunnerLanguage>
    <div className={current === 'front' ? 'rrf-painted-shell' : undefined} style={current === 'front' ? undefined : { background: RR.slate, minHeight: '100vh', color: RR.bone }}>
      {current === 'front' ? <RoadrunnerPaintedHeader /> : <RoadrunnerMasthead current={current} narrow={narrow} />}
      <RoadrunnerLanguageStatus />

      {children}

      {/* ── THE OFFER GOES LAST, NOT FIRST ──────────────────────────────────────
          The book can be saved to the phone as its own app — its own amber icon, its own
          full-screen window, no browser around it. It used to sit directly under the
          masthead, which meant the first thing a man saw when he opened his book was a
          strip asking him to install something. That is the app talking about itself
          before it has shown him a single figure. The work comes first; the offer is made
          at the foot of the page, once he has seen what he would be installing. */}
      <RoadrunnerInstall painted={current === 'front'} />

      {current === 'front' ? <RoadrunnerPaintedFooter /> : <RoadrunnerFooter narrow={narrow} />}
    </div>
    </RoadrunnerLanguage>
    </SiteLanguageProvider>
  );
}