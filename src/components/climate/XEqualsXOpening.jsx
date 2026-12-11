import React from 'react';
import { Link } from 'react-router-dom';
import { MarkRecord, MarkXEqualsX } from '@/components/climate/RecordFootMarks';
import { InkArrow } from '@/components/climate/cartoons/CartoonInkIcons';
import ShareCardButton from '@/components/climate/ShareCardButton';
import { buildCovenantCard } from '@/components/climate/xEqualsXCard';
import { recordAddress } from '@/components/climate/recordAddress';
import { COVENANT, COVENANT_ENTRY, COVENANT_SHARE } from '@/components/climate/xEqualsXCopy';

// The invitation and room entrances belong to the opening, not a separate sales strip.
export default function XEqualsXOpening() {
  return (
    <section className="covenant-hero" aria-labelledby="why-this-record">
      <div className="covenant-hero-inner">
        <div className="covenant-hero-signature">
          <h1 id="why-this-record" className="covenant-title" translate="no" aria-label="x equals x"><MarkXEqualsX size={64} /></h1>
          <p className="covenant-kicker">{COVENANT.kicker}</p>
        </div>
        <p className="covenant-front-line">
          {COVENANT.titleLead} <span className="covenant-front-line-mark">{COVENANT.titleMark}</span>
        </p>
        {/* The mark's human meaning comes before the optional arithmetic. */}
        <p className="covenant-place-line">{COVENANT.place}</p>
        <p className="covenant-hero-commons"><a href="#three-words">The Commons is all of us.</a> The Record is what we share.</p>
        <div className="covenant-hero-context">
          <div className="covenant-hero-statement">
            <blockquote className="covenant-voice">“Together we can change the course of climate change.”</blockquote>
            <div className="covenant-voice-plate">
              <p className="covenant-voice-name">Janine M. H. Selendy</p>
              <Link to="/ClimateFounder" className="covenant-voice-link">Horizon International</Link>
            </div>
          </div>
          <div className="covenant-hero-invitation">
            <div className="covenant-hero-actions">
              <Link to="/TogetherChangeClimate" className="covenant-btn"><MarkRecord size={22} />Open the record</Link>
              <div className="covenant-share"><ShareCardButton icon={InkArrow} instant entry={COVENANT_ENTRY} build={buildCovenantCard} label="Share" link={recordAddress('/x=x')} description={COVENANT_SHARE} includeMessage windowTitle="Share x=x" /></div>
            </div>
            <p className="covenant-access">Free to read. No account needed.</p>
          </div>
        </div>
        <p className="covenant-cover-credit">Painting made for the record with BASE 1.</p>
      </div>
      {/* ── THE ROOMS ARE THE BAND ABOVE, AND THE BAND WORKS ──────────────────────
          Brian, 10 December: "x=x could be doing it the same as the big boxes don't work."
          They did not, and he was right to feel it: each one pointed at an anchor and no
          room, so it scrolled the record down and left it open on "all" — the door named a
          room it had not opened. The record's own band now stands above this page and opens
          the room it names, so these three boxes were a second, broken copy of the same
          three rooms on the same screen. They are gone; the band does it. */}
    </section>
  );
}