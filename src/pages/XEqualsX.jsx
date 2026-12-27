import React from 'react';
import { Link } from 'react-router-dom';
import { MarkRecord } from '@/components/climate/RecordFootMarks';
import { InkArrow } from '@/components/climate/cartoons/CartoonInkIcons';
import XEqualsXOpening from '@/components/climate/XEqualsXOpening';
import XEqualsXNaming from '@/components/climate/XEqualsXNaming';
import XEqualsXMorseLine from '@/components/climate/XEqualsXMorseLine';
import XEqualsXCollective from '@/components/climate/XEqualsXCollective';
import XEqualsXRooms from '@/components/climate/XEqualsXRooms';
import XEqualsXTheMaths from '@/components/climate/XEqualsXTheMaths';
import XEqualsXTakeNothing from '@/components/climate/XEqualsXTakeNothing';
import XEqualsXLightBand from '@/components/climate/XEqualsXLightBand';
import XEqualsXJanineStory from '@/components/climate/XEqualsXJanineStory';
import XEqualsXWorking from '@/components/climate/XEqualsXWorking';
import XEqualsXShareClip from '@/components/climate/XEqualsXShareClip';
import XEqualsXClosing from '@/components/climate/XEqualsXClosing';
import ShareCardButton from '@/components/climate/ShareCardButton';
import { buildCovenantCard } from '@/components/climate/xEqualsXCard';
import { recordAddress } from '@/components/climate/recordAddress';
import { COVENANT_ENTRY, COVENANT_SHARE } from '@/components/climate/xEqualsXCopy';
import '@/components/climate/x-equals-x-page.css';
import '@/components/climate/x-equals-x-connections.css';
import '@/components/climate/x-equals-x-desktop.css';
import '@/components/climate/x-equals-x-mobile.css';
import '@/components/climate/x-equals-x-composition.css';

export default function XEqualsX() {
  return (
    <div id="x-equals-x" className="covenant-page" data-record-technical>
      {/* What it is, and whose sentence it follows. */}
      <XEqualsXOpening />
      {/* What we are: the Commons, the Record they fill, and the mark that holds them equal. */}
      <XEqualsXNaming />
      {/* ── THE THREE ROOMS, BEFORE THE ARGUMENT ────────────────────────────────
          Janine keeps bringing the conversation back to crises, solutions and actions, and
          she is right. A page that argues for a record and never points at what the record
          holds is asking a reader to take the argument on trust. The three rooms now sit
          directly under the mark, wearing the same band the record's own front page uses,
          so somebody arriving from a message can go straight to the world's score. */}
      <XEqualsXRooms />
      {/* ── THE ARITHMETIC, IN THE OPEN ─────────────────────────────────────────
          "Make sense mathematically" — it did, in a band that was written, styled, honest
          about its own limits, and then mounted inside a fold nobody opens. A claim about
          extraction that hides its arithmetic in a collapsible is a claim asking to be
          believed. It is in the reading order now, where a sceptic meets it without having
          to hunt for it. */}
      <XEqualsXTheMaths />
      <XEqualsXTakeNothing />
      {/* What is on the record, and the doors out of this page. */}
      <XEqualsXCollective />
      {/* Why it exists, in her own work. */}
      <XEqualsXJanineStory />
      {/* How an entry is checked, and what the page will not claim. */}
      <XEqualsXWorking />
      {/* ── THE ONE THING A READER CAN CHECK WITHOUT US ──────────────────────────
          Hydrogen and sodium leave their own lines in light, the numbers are NIST's, and a
          reader can drag the spectrum and read the wavelength, the frequency and the photon
          energy for themselves. It was built, styled and mounted nowhere: the coolest thing
          on the page and the least shown. It comes after the working rather than before it,
          because a method is only worth something once a reader knows what is at stake. The
          band says plainly that lines in light are evidence of composition and not of
          anybody's worth — the connection is the method, and the method is the whole point. */}
      <XEqualsXLightBand />
      {/* The mark as a signal: three characters, sounded only when asked. It sits here, next
          to the passing on, rather than between the reader and what the record holds. */}
      <details className="covenant-takeaway covenant-fold">
        <summary>Hear the mark · take the six-second film</summary>
        <XEqualsXMorseLine />
        <XEqualsXShareClip />
      </details>
      <XEqualsXClosing />
      <div className="covenant-close">
        <Link to="/TogetherChangeClimate" className="covenant-btn"><MarkRecord size={22} />Open the record</Link>
        <div className="covenant-share"><ShareCardButton icon={InkArrow} instant entry={COVENANT_ENTRY} build={buildCovenantCard} label="Share" link={recordAddress('/x=x')} description={COVENANT_SHARE} includeMessage windowTitle="Share x=x" /></div>
      </div>
    </div>
  );
}