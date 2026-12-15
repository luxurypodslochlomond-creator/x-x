import React from 'react';
import RoadrunnerInstall from './RoadrunnerInstall';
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
  // The yard and the drivers' page stand on paper. The book keeps its dark cab.
  const painted = current === 'front' || current === 'word';

  return (
    // The tongue door in the gantry reads and writes the platform's one language choice.
    // Without this provider it would save nothing at all — a door painted on a wall.
    <SiteLanguageProvider>
    <RoadrunnerLanguage>
    <div data-roadrunner="" className={painted ? 'rrf-painted-shell' : undefined} style={painted ? undefined : { background: RR.slate, minHeight: '100vh', color: RR.bone }}>
      {/* ── ONE SIGN, EVERY PAGE ────────────────────────────────────────────────
          The book, the papers and the conditions used to wear a different masthead with a
          different set of doors, so the product changed its own menu halfway through and
          stopped feeling like itself. Every page now stands under the same painted sign and
          the same six doors; only the sheet below it differs — paper for the yard and the
          drivers' page, the dark cab for the working screens. */}
      <RoadrunnerPaintedHeader title={current === 'front'} current={current} />
      <RoadrunnerLanguageStatus />

      {children}

      {/* ── THE OFFER GOES LAST, NOT FIRST ──────────────────────────────────────
          The book can be saved to the phone as its own app — its own amber icon, its own
          full-screen window, no browser around it. It used to sit directly under the
          masthead, which meant the first thing a man saw when he opened his book was a
          strip asking him to install something. That is the app talking about itself
          before it has shown him a single figure. The work comes first; the offer is made
          at the foot of the page, once he has seen what he would be installing. */}
      <RoadrunnerInstall painted={painted} />

      {/* ── ONE LID ON EVERY PAGE ────────────────────────────────────────────────
          The painted foot was only fitted to the two paper pages, so the book, the papers
          and the rules ended on a bare line of copyright in a different hand — the same
          drift the masthead had before it was made one sign. Every page of the product now
          ends on the same painted lid, and only the yard gets the extra plate on it, because
          the yard is the thing you send. */}
      <RoadrunnerPaintedFooter card={current === 'front'} />
    </div>
    </RoadrunnerLanguage>
    </SiteLanguageProvider>
  );
}