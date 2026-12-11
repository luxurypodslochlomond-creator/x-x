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

export default function XEqualsX() {
  return (
    <div id="x-equals-x" className="covenant-page" data-record-technical>
      <XEqualsXOpening />
      {/* Which word means what, before the page says what the mark means. */}
      <XEqualsXNaming />
      {/* The same mark as a sound, played only on request. */}
      <XEqualsXMorseLine />
      {/* What the mark means is said inside the naming band above, once, rather than in a
          band of its own that repeated it. */}
      <XEqualsXCollective />
      <XEqualsXJanineStory />
      <XEqualsXWorking />
      {/* Six seconds of the mark on paper, for a reader who wants to send it on. */}
      <XEqualsXShareClip />
      <XEqualsXClosing />
      <div className="covenant-close">
        <Link to="/TogetherChangeClimate" className="covenant-btn"><MarkRecord size={22} />Open the record</Link>
        <div className="covenant-share"><ShareCardButton icon={InkArrow} instant entry={COVENANT_ENTRY} build={buildCovenantCard} label="Share" link={recordAddress('/x=x')} description={COVENANT_SHARE} includeMessage windowTitle="Share x=x" /></div>
      </div>
    </div>
  );
}