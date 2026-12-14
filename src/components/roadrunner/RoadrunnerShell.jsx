import React from 'react';
import RoadrunnerFooter from '@/components/roadrunner/RoadrunnerFooter';
import RoadrunnerMasthead from './RoadrunnerMasthead';
import RoadrunnerInstall from './RoadrunnerInstall';
import useNarrow from './useNarrow';
import { SiteLanguageProvider } from '@/components/shared/SiteLanguage';
import { RR } from './roadrunnerBrand';
import RoadrunnerLanguage from '@/components/roadrunner/RoadrunnerLanguage';
import RoadrunnerLanguageStatus from '@/components/roadrunner/RoadrunnerLanguageStatus';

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
    <div style={{ background: RR.slate, minHeight: '100vh', color: RR.bone }}>
      <RoadrunnerMasthead current={current} narrow={narrow} />
      <RoadrunnerLanguageStatus />

      {/* The book can be saved to the phone as its own app — its own amber icon, its
          own full-screen window, no browser around it. */}
      <RoadrunnerInstall />

      {children}

      <RoadrunnerFooter narrow={narrow} />
    </div>
    </RoadrunnerLanguage>
    </SiteLanguageProvider>
  );
}