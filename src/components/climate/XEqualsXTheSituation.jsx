import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { readCounts, ROOMS } from '@/components/climate/RecordRoomsBand';

// ── THE WORLD, BEFORE US ───────────────────────────────────────────────────────
// The page was a row of claims about itself: we are the Commons, we are connected, we are
// equal. Read end to end it exclaims — because a page that keeps saying what it is is a
// badge, and a badge is not radical. What was missing from the page that explains a climate
// record was the climate.
//
// So the world stands here, in four short lines, before the page says one word about
// itself. Nothing in it is invented and nothing in it is a slogan: the harm, the fixes,
// the delay, and then the one thing this place does with all three.
//
// ── AND THEN IT HANDS YOU THE THING ITSELF ─────────────────────────────────────
// Brian, 27 December: "still doesn't feel like focusing on crisis and actions and solutions
// and still feels like too much to me." A visitor read a thousand words about a record of
// crises, solutions and actions, was never shown one, and had no way in but the nav above.
//
// ── A TALLY, NOT THREE LINKS IN A SENTENCE ────────────────────────────────────
// The first fix printed the three rooms as underlined words inside a paragraph, and Brian
// came straight back: "why does it feel clunky and not custom." He was right — three
// hyperlinks in a sentence is what a wiki does. This is the record's own furniture instead:
// a printed tally, three cells under a rule, each with the room's own mark, the figure set
// as a figure, and the room's name in the machine's small capitals. It is the one piece of
// hard data on the page, so it is set the way this record sets hard data.
//
// It is not the shell's room band again. That band is three tabs at the top of every page;
// this is a count, inside the argument, that can only come from the record itself. The
// figures are read by the same function the band reads, so the two can never disagree.
//
// No guess is ever printed: until the counts arrive each cell shows a dash. A page about
// honesty does not say "0 crises" while it is still asking.
function Tally() {
  const [counts, setCounts] = useState({});

  useEffect(() => {
    let live = true;
    readCounts().then((value) => { if (live) setCounts(value || {}); });
    return () => { live = false; };
  }, []);

  return (
    <div className="covenant-tally">
      {ROOMS.map(({ key, kind, label, Mark, to }) => (
        <Link key={key} to={to} className="covenant-tally-cell" data-record-kind={kind}>
          <span className="covenant-tally-mark" aria-hidden="true"><Mark size={17} /></span>
          <span className="covenant-tally-count">{counts[key] ?? '—'}</span>
          <span className="covenant-tally-name">{label}</span>
        </Link>
      ))}
    </div>
  );
}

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
          <Tally />
          <p className="covenant-tally-say">Open any of them.</p>
        </div>
      </div>
    </section>
  );
}