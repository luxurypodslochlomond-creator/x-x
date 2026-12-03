import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import XEqualsXOpening from '@/components/climate/XEqualsXOpening';
import XEqualsXSignalBand from '@/components/climate/XEqualsXSignalBand';
import XEqualsXWhyTheName from '@/components/climate/XEqualsXWhyTheName';
import XEqualsXJanineStory from '@/components/climate/XEqualsXJanineStory';
import XEqualsXCollective from '@/components/climate/XEqualsXCollective';
import XEqualsXArrangement from '@/components/climate/XEqualsXArrangement';
import XEqualsXTheAIPoint from '@/components/climate/XEqualsXTheAIPoint';
import XEqualsXMachine from '@/components/climate/XEqualsXMachine';
import XEqualsXStand from '@/components/climate/XEqualsXStand';
import XEqualsXDiscovery from '@/components/climate/XEqualsXDiscovery';
import XEqualsXOnRecord from '@/components/climate/XEqualsXOnRecord';
import XEqualsXPromises from '@/components/climate/XEqualsXPromises';
import XEqualsXCheck from '@/components/climate/XEqualsXCheck';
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
      <XEqualsXCollective />
      {/* ── THE NAME, EXPLAINED WHERE IT IS SHOWN ──────────────────────────────────
          Brian, 3 December: "love x=x page but as you go down the page doesn't feel or
          sound like us… doesn't feel coolasfuck connected."
          He was feeling something exact, and it was the order rather than the words. The
          page prints X = X at the size of a headline in its first screen and then does not
          say what it means until the seventh section — after the tools, after the AI
          question, after the machine's note. So a reader carried the record's own name
          through six bands waiting for it to be explained, and by the time it was, it
          arrived as an aside in the middle of the machinery.
          Nothing is rewritten and nothing is cut. The principle now stands where the mark is
          first shown: the position (the planet is not content), then the principle it rests
          on (no life is disposable), then the evidence, then the tools. One move, and the
          page stops explaining itself backwards. */}
      <XEqualsXWhyTheName />
      <XEqualsXStand />
      {/* One breath of plain speech between the evidence and the tools: what the record
          thinks a discovery is, in the record's own logic. Asked for by name on 3 December. */}
      <XEqualsXDiscovery />
      <XEqualsXArrangement />
      <XEqualsXTheAIPoint />
      <XEqualsXMachine />
      <XEqualsXJanineStory />
      <XEqualsXOnRecord />
      <XEqualsXPromises />
      <XEqualsXSignalBand />
      <XEqualsXCheck />
      <XEqualsXClosing />
      <div className="covenant-close">
        <Link to="/TogetherChangeClimate" className="covenant-btn">Open the record <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        <div className="covenant-share"><ShareCardButton instant entry={COVENANT_ENTRY} build={buildCovenantCard} label="Share" link={recordAddress('/x=x')} description={COVENANT_SHARE} includeMessage windowTitle="Share x=x" /></div>
      </div>
      <XEqualsXPhoneBar />
    </div>
  );
}