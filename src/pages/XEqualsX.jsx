import React from 'react';
import { Link } from 'react-router-dom';
import { MarkRecord } from '@/components/climate/RecordFootMarks';
import { InkArrow } from '@/components/climate/cartoons/CartoonInkIcons';
import XEqualsXOpening from '@/components/climate/XEqualsXOpening';
import XEqualsXNaming from '@/components/climate/XEqualsXNaming';
import XEqualsXMorseLine from '@/components/climate/XEqualsXMorseLine';
import XEqualsXCollective from '@/components/climate/XEqualsXCollective';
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
      {/* What is on the record, and the doors out of this page. */}
      <XEqualsXCollective />
      {/* Why it exists, in her own work. */}
      <XEqualsXJanineStory />
      {/* How an entry is checked, and what the page will not claim. */}
      <XEqualsXWorking />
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