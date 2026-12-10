// Force rebuild — the front door now says what the place is, and prices nothing.
import React from 'react';
import WelcomeOpening from '@/components/welcome/WelcomeOpening';
import WelcomeSignal from '@/components/welcome/WelcomeSignal';
import WelcomeTools from '@/components/welcome/WelcomeTools';
import WelcomeHonest from '@/components/welcome/WelcomeHonest';
import ZappLoveBanner from '@/components/welcome/ZappLoveBanner';
import LanguageButton from '@/components/shared/LanguageButton';
// One scale for the whole front door — see the file for why. Eleven sizes became four.
import '@/components/welcome/welcome-door.css';

export default function WelcomePage() {
  return (
    <div className="welcome-door min-h-screen bg-[#f4efe4] text-[#1a1612] twcc-scanlines relative">
      <div className="max-w-6xl mx-auto px-6 py-14 space-y-14 relative z-10">
        {/* The order is the argument, and it does not stop to admire anything:
            what this is, the thing made for children, the tools, the honest bit, and then
            the mark signed off in the smallest code there is. The signal was a box between
            the opening and the banner, interrupting all of that to show off. It ends the
            page now. */}
        {/* ── THE TONGUE, ON THE FRONT DOOR ─────────────────────────────────────
            The language door lived only inside the menu, which is not where a reader who
            cannot read English goes looking. It stands at the top of the page now, saying
            what it costs (nothing) before anything else on the page asks for attention.
            The choice is the same one the record keeps, so it is never picked twice. */}
        <div className="flex items-center justify-between gap-4 -mb-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6b6258]">
            Every language on Earth · free
          </p>
          <LanguageButton tone="paper" />
        </div>

        <WelcomeOpening />
        <ZappLoveBanner />
        <WelcomeTools />
        <WelcomeHonest />
        <WelcomeSignal />

        {/* ── THE SIGNATURE ──────────────────────────────────────────────────────
            The page ends on a line that has no company in it, because there isn't one.
            A stranger who has read all the way down here has one question left, and it
            is not "what else do you sell" — it is "who is behind this and what do they
            want from me". So the foot answers it in the smallest type on the page: two
            people, a hill, and every word above still free. It is also the plainest
            statement of the promise the whole page rests on, printed last so it is the
            sentence a reader carries away. */}
        <div className="text-center space-y-2">
          <p className="font-mono text-xs text-[#6b6258]">Built with love ♾️❤️</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6b6258]/80 leading-relaxed">
            No company behind it · nothing above costs anything · made in Scotland from photons
          </p>
        </div>
      </div>
    </div>
  );
}