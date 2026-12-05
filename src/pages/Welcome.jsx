// Force rebuild — the front door now says what the place is, and prices nothing.
import React from 'react';
import WelcomeOpening from '@/components/welcome/WelcomeOpening';
import WelcomeSignal from '@/components/welcome/WelcomeSignal';
import WelcomeTools from '@/components/welcome/WelcomeTools';
import WelcomeHonest from '@/components/welcome/WelcomeHonest';
import ZappLoveBanner from '@/components/welcome/ZappLoveBanner';

export default function WelcomePage() {
  return (
    <div className="min-h-screen bg-[#f4efe4] text-[#1a1612] twcc-scanlines relative">
      <div className="max-w-6xl mx-auto px-6 py-14 space-y-14 relative z-10">
        <WelcomeOpening />
        <WelcomeSignal />
        <ZappLoveBanner />
        <WelcomeTools />
        <WelcomeHonest />

        <div className="text-center">
          <p className="font-mono text-xs text-[#6b6258]">Built with love ♾️❤️</p>
        </div>
      </div>
    </div>
  );
}