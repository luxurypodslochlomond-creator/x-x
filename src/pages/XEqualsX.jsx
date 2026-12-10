import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import XEqualsXOpening from '@/components/climate/XEqualsXOpening';
import XEqualsXMorseLine from '@/components/climate/XEqualsXMorseLine';
import XEqualsXLightBand from '@/components/climate/XEqualsXLightBand';
import XEqualsXTheMaths from '@/components/climate/XEqualsXTheMaths';
import XEqualsXWhyTheName from '@/components/climate/XEqualsXWhyTheName';
import XEqualsXCollective from '@/components/climate/XEqualsXCollective';
import XEqualsXJanineStory from '@/components/climate/XEqualsXJanineStory';
import XEqualsXWorking from '@/components/climate/XEqualsXWorking';
import XEqualsXClosing from '@/components/climate/XEqualsXClosing';
import XEqualsXPhoneBar from '@/components/climate/XEqualsXPhoneBar';
import ShareCardButton from '@/components/climate/ShareCardButton';
import { buildCovenantCard } from '@/components/climate/xEqualsXCard';
import { recordAddress } from '@/components/climate/recordAddress';
import { COVENANT_ENTRY, COVENANT_SHARE } from '@/components/climate/xEqualsXCopy';
import '@/components/climate/x-equals-x-page.css';
import '@/components/climate/x-equals-x-connections.css';

export default function XEqualsX() {
  return (
    <div id="x-equals-x" className="covenant-page" data-record-technical>
      <XEqualsXOpening />
      {/* ── THE MARK, SENT UNDER THE MARK ─────────────────────────────────────────
          Brian, 10 December: "where's x=x Morse over that bro". It was written on 26
          November and then lost when the page was rebuilt: the component was still in the
          app with nothing rendering it and no styles behind it, so the one page that argues
          for the record was the one page where the smallest signal was missing.
          It stands directly under the law, because that is what it is — the same three
          characters in a code that needs no tongue, no font and no power beyond a switch. */}
      <XEqualsXMorseLine />
      {/* ── THE WORLD BEFORE THE ARITHMETIC ─────────────────────────────────────
          Brian, 10 December: "the maths don't make sense bro, no physics". The order
          was the fault. The page argued from a percentage and only reached the physical
          world at the very bottom, inside a closed drawer — so a reader met the claim
          before ever meeting the thing the claim was about. The light comes first now,
          because it is the only part of the argument that can be checked in a physics
          book, and the arithmetic follows as what a toll does to it. */}
      <XEqualsXLightBand />
      <XEqualsXTheMaths />
      <XEqualsXWhyTheName />
      <XEqualsXCollective />
      <XEqualsXJanineStory />
      <XEqualsXWorking />
      <XEqualsXClosing />
      <div className="covenant-close">
        <Link to="/TogetherChangeClimate" className="covenant-btn">Open the record <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        <div className="covenant-share"><ShareCardButton instant entry={COVENANT_ENTRY} build={buildCovenantCard} label="Share" link={recordAddress('/x=x')} description={COVENANT_SHARE} includeMessage windowTitle="Share x=x" /></div>
      </div>
      <XEqualsXPhoneBar />
    </div>
  );
}