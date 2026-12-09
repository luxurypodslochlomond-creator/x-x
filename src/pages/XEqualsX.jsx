import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import XEqualsXOpening from '@/components/climate/XEqualsXOpening';
import XEqualsXSignalBand from '@/components/climate/XEqualsXSignalBand';
import XEqualsXWhyTheName from '@/components/climate/XEqualsXWhyTheName';
import XEqualsXJanineStory from '@/components/climate/XEqualsXJanineStory';
import XEqualsXTheMaths from '@/components/climate/XEqualsXTheMaths';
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
  const working = useRef(null);

  // ── A LINK THAT ALREADY POINTS INTO THE WORKING STILL LANDS ───────────────────
  // Folding the nine sections away would have quietly broken two links that are already
  // out in the world: the machine's own note is reached from the AI answer above it, and
  // the Base One room sends a reader to the AI question on this page by name. A link that
  // opens a page and then stops at a closed drawer is worse than no link, so if the address
  // arrives carrying an id that lives inside the working, the working opens itself and the
  // reader is put where the link promised they would be.
  useEffect(() => {
    const id = window.location.hash.replace('#', '');
    if (!id || !working.current) return;
    const target = document.getElementById(id);
    if (!target || !working.current.contains(target)) return;
    working.current.open = true;
    requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
  }, []);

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
          on (no life is disposable), then — since 9 December — the person whose work it
          follows, and then the working. One move, and the page stops explaining itself
          backwards. */}
      <XEqualsXWhyTheName />
      {/* ── THE PERSON WHOSE WORK THIS FOLLOWS, BEFORE THE MACHINERY ───────────────
          She was tenth, after the evidence, the discovery test, the tools, the AI answer and
          the machine's note — so the one human reason the record exists arrived after six
          bands of argument, as though the work were the conclusion of the reasoning rather
          than the reason for it. She comes fourth now: the position, the principle, then the
          woman whose life's work the principle was borrowed from, then the working.
          Not a word of hers has been touched. Only the order she is met in. */}
      <XEqualsXJanineStory />
      {/* ── THE PROOF, BEFORE THE WORKING ──────────────────────────────────────────
          Brian, 9 December: "surely x=x coolasfuck statement but mathematically so everyone
          grasps it as well bro, and physics if needed, but simple."
          He found the hole. The page said it was against extraction in five bands and in
          five sets of words, and not one of them showed why that is true rather than
          merely decent. A stand resting on sentiment is a preference; the same stand
          resting on one line of arithmetic is a proof, and a proof does not ask to be
          believed — it asks to be followed, which is the only authority this record claims
          anywhere. So the arithmetic stands in the open, above the drawer: any cut,
          repeated, ends in nothing, therefore the only rate that keeps the whole is zero,
          therefore x = x is the one map that loses nothing. Nothing added to the argument
          and nothing taken from it — only the working shown where the stand is made. */}
      <XEqualsXTheMaths />
      {/* ── THE WORKING, ONE TAP DEEP ───────────────────────────────────────────────
          Brian, 9 December, after the wall: "you sure x=x page coolasfuck".
          I was sure of the words and not of the shape. Fourteen bands is a page explaining
          itself, and a page that explains itself for fourteen bands does not land however
          good the sentences are — the evidence, the discovery test, the tools, the AI answer,
          the machine's note, the counts, the promises, the signal band and the check were all
          set at the same weight as the things that carry it, so nothing was louder than
          anything else and the whole page read as a document rather than as a stand.
          So the five that carry it stay in the open — the mark, the position, the principle,
          the person, the purpose — and the nine that show the working sit under one honest
          label, in their own order, kept whole. Nothing is deleted, nothing is reworded,
          nothing is hidden: it is one tap, and the label says exactly what is behind it. */}
      <section className="covenant-hold" aria-labelledby="the-working">
        <div className="covenant-hold-inner">
          <p className="covenant-kicker">The working · nine sections, kept whole</p>
          <h2 id="the-working">Everything this page has to show for itself.</h2>
          <p className="covenant-hold-lead">
            The case and its sources. What this record counts as a discovery. How the tools are used, and the fair
            question about the machine that helped type it. What is on the record now. What we promise, and how to
            check every part of it. Nine sections, unchanged and in the order they were written.
          </p>
          <details className="covenant-hold-details" ref={working}>
            <summary>Open the working</summary>
            <div className="covenant-hold-body">
              <XEqualsXStand />
              {/* One breath of plain speech between the evidence and the tools: what the
                  record thinks a discovery is, in the record's own logic. Asked for by name
                  on 3 December. */}
              <XEqualsXDiscovery />
              <XEqualsXArrangement />
              <XEqualsXTheAIPoint />
              <XEqualsXMachine />
              <XEqualsXOnRecord />
              <XEqualsXPromises />
              <XEqualsXSignalBand />
              <XEqualsXCheck />
            </div>
          </details>
        </div>
      </section>
      <XEqualsXClosing />
      <div className="covenant-close">
        <Link to="/TogetherChangeClimate" className="covenant-btn">Open the record <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        <div className="covenant-share"><ShareCardButton instant entry={COVENANT_ENTRY} build={buildCovenantCard} label="Share" link={recordAddress('/x=x')} description={COVENANT_SHARE} includeMessage windowTitle="Share x=x" /></div>
      </div>
      <XEqualsXPhoneBar />
    </div>
  );
}