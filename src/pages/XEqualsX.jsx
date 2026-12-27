import React from 'react';
import { Link } from 'react-router-dom';
import { MarkRecord } from '@/components/climate/RecordFootMarks';
import { InkArrow } from '@/components/climate/cartoons/CartoonInkIcons';
import XEqualsXOpening from '@/components/climate/XEqualsXOpening';
import XEqualsXNaming from '@/components/climate/XEqualsXNaming';
import XEqualsXMorseLine from '@/components/climate/XEqualsXMorseLine';
import XEqualsXCollective from '@/components/climate/XEqualsXCollective';
import XEqualsXRooms from '@/components/climate/XEqualsXRooms';
import XEqualsXTakeNothing from '@/components/climate/XEqualsXTakeNothing';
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
      {/* ── ONE BAND OF ARITHMETIC, NOT TWO ─────────────────────────────────────
          Yesterday this page carried the worked example and the plot side by side: the same
          argument twice, in two shapes, which is a pair and reads as clutter. The plot stays,
          because a reader moving the number themselves is worth more than a reader being
          shown it. The worked example goes, and the honesty that lived in its footnotes —
          that cuts approach zero and never reach it, and that none of this measures a person
          — is now said inside the band itself, in one paragraph instead of two sections. */}
      <XEqualsXTakeNothing />
      {/* What is on the record, and the doors out of this page. */}
      <XEqualsXCollective />
      {/* Why it exists, in her own work. */}
      <XEqualsXJanineStory />
      {/* How an entry is checked, and what the page will not claim. */}
      <XEqualsXWorking />
      {/* ── THE SPECTROSCOPE CAME OFF THIS PAGE, SAME DAY ────────────────────────
          It is good work and it is the wrong room. A page about what a record will not do
          had a physics instrument in it, which made the whole thing feel like a demonstration
          rather than a promise. It is a method shown in public, so it belongs where the record
          asks to be checked — not in the essay about why it exists. The component is untouched
          and still there; it is simply not standing in this reading order any more. */}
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