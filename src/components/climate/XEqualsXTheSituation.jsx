import React from 'react';

// ── THE WORLD, BEFORE US ───────────────────────────────────────────────────────
// The page was a row of claims about itself: we are the Commons, we are connected, we are
// equal. Read end to end it exclaims — because a page that keeps saying what it is is a
// badge, and a badge is not radical. What was missing from the page that explains a climate
// record was the climate.
//
// So the world stands here, in four short lines, before the page says one word about
// itself. Nothing in it is invented and nothing in it is a slogan: the harm, the fixes,
// the delay, and then the one thing this place does with all three. It also does the work
// of joining the page up — every section after it is an answer to a line in it: who keeps
// it, how it connects, how it is checked, and what it refuses to take.
//
// Kept short on purpose. Three sentences and a list of four refusals will hold a reader;
// a paragraph explaining why the paragraph is important will not.
export default function XEqualsXTheSituation() {
  return (
    <section id="the-situation" className="covenant-collective" aria-labelledby="the-situation-heading">
      <div className="covenant-collective-inner">
        <div className="covenant-collective-position">
          <h2 id="the-situation-heading">What is happening.</h2>
        </div>
        <div className="covenant-collective-argument">
          <p>The ice is going. The water is rising. The heat is killing people.</p>
          <p>Some of what is being done about it works, and can be copied. Some of it is being held back by people who profit from the delay.</p>
          <p className="covenant-collective-call"><strong>All of it is kept here.</strong> The harm, the fixes, the people already doing them. Dated, sourced, signed by a person. Nothing for sale. Nothing ranked.</p>
        </div>
      </div>
    </section>
  );
}