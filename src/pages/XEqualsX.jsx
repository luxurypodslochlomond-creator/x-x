import React from 'react';
import { Link } from 'react-router-dom';
import { MarkRecord } from '@/components/climate/RecordFootMarks';
import { InkArrow } from '@/components/climate/cartoons/CartoonInkIcons';
import XEqualsXOpening from '@/components/climate/XEqualsXOpening';
import XEqualsXTheSituation from '@/components/climate/XEqualsXTheSituation';
import XEqualsXNaming from '@/components/climate/XEqualsXNaming';
import XEqualsXMorseLine from '@/components/climate/XEqualsXMorseLine';
import XEqualsXCollective from '@/components/climate/XEqualsXCollective';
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
      {/* ── THE WORLD, BEFORE US ────────────────────────────────────────────────
          Brian, 27 December: "why does it feel like we're trying to exclaim… why aren't we
          radical for all right reasons… why sections not connected… why feel missing
          something." He was reading a page that never once mentioned the climate. Every
          section was a claim about itself, which is what makes a page shout and what makes
          its sections sit beside each other instead of following on.
          The world now stands directly under the opening, in four short lines, before the
          page says anything about what it is. Every section after it answers a line in it. */}
      <XEqualsXTheSituation />
      {/* What we are: the Commons, the Record they fill, and the mark that holds them equal. */}
      <XEqualsXNaming />
      {/* ── THE THREE ROOMS ARE NOT DRAWN HERE, AND THAT IS THE FIX ─────────────
          I mounted a band of the three rooms under the mark on 27 December, to answer
          Janine's "crises, actions and solutions". The shell around this page was already
          drawing them, two inches above, and opens the room it names — so the page carried
          the same three rooms twice on one screen, in two different treatments. That is the
          pair that felt wrong. The band that works is the one above; this one is gone, and
          the rooms are still one tap away from the top of the page.
          What is left in the reading order is the argument: what it is, what we are, who is
          connected, why it exists, how it is checked, and then what it refuses to do. */}
      {/* What is on the record, and the doors out of this page. */}
      <XEqualsXCollective />
      {/* Why it exists, in her own work. */}
      <XEqualsXJanineStory />
      {/* How an entry is checked, and what the page will not claim. */}
      <XEqualsXWorking />
      {/* ── THE ARITHMETIC, AS THE LAST ARGUMENT ────────────────────────────────
          It was sitting between the mark and "connected by the work", which put a chart in
          the middle of the page's introduction. A promise about what will not be taken from
          you lands hardest at the end, once the reader knows what is being promised and how
          it is checked. So the toll comes after the working and immediately before the
          closing — the economic half of the same sentence the working just made.
          One band, not two: the worked example went, and the honesty that lived in its
          footnotes is now said inside this band instead of in a section of its own. */}
      <XEqualsXTakeNothing />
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