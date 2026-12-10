import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import XEqualsXOpening from '@/components/climate/XEqualsXOpening';
import XEqualsXMorseLine from '@/components/climate/XEqualsXMorseLine';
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
import '@/components/climate/x-equals-x-desktop.css';

export default function XEqualsX() {
  return (
    <div id="x-equals-x" className="covenant-page" data-record-technical>
      <XEqualsXOpening />
      {/* The same mark as a sound, played only on request. */}
      <XEqualsXMorseLine />
      {/* ── THE LIGHT CAME OFF THE LAW'S PAGE ────────────────────────────────────────
          Brian, 10 December: "is read the light weird bro what we trying to say… no context
          in places bro not understandable".
          He was reading it correctly. The page said no one above anyone, then handed him
          hydrogen and sodium, then said nobody stole anything — and never once said why a
          star's spectrum was standing between two statements about people. The line that
          was meant to join them ("we borrow the habit, not the authority") was a disclaimer
          at the bottom, which is the one place a reader has already given up.
          Light can say what a star is made of. It cannot say who is worth more, and no
          amount of explaining makes that a step in an argument about people. So it is off
          the page rather than defended on it. The files are kept, whole, so the spectrum
          can have its own address later if it is ever wanted for its own sake. */}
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