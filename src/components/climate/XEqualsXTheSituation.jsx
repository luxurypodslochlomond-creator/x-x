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
// the delay, and then the one thing this place does with all three. It also does the work
// of joining the page up — every section after it is an answer to a line in it: who keeps
// it, how it connects, how it is checked, and what it refuses to take.
//
// ── AND THEN IT HANDS YOU THE THING ITSELF ─────────────────────────────────────
// Brian, 27 December, at two in the morning: "still doesn't feel like focusing on crisis
// and actions and solutions and still feels like too much to me."
// He was right, and it was not a styling fault. A visitor read a thousand words about a
// record of crises, solutions and actions and was never shown one, and never given a way
// in except the nav above them. So the last thing in this band is not a claim, it is the
// three rooms with their real counts, each one a door. The figures are read by the same
// function the record's own room band reads, so this line can never disagree with the page
// it opens.
//
// The numbers are never shown as a guess: until the counts arrive the rooms are named
// without them. A page about honesty does not print "0 crises" while it is still asking.
function RoomLink({ room, count }) {
  return (
    <Link to={room.to}>
      {count != null ? `${count} ${room.label.toLowerCase()}` : `the ${room.label.toLowerCase()}`}
    </Link>
  );
}

export default function XEqualsXTheSituation() {
  const [counts, setCounts] = useState({});

  useEffect(() => {
    let live = true;
    readCounts().then((value) => { if (live) setCounts(value || {}); });
    return () => { live = false; };
  }, []);

  const [crisis, solution, actions] = ROOMS;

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
          <p>
            <strong>
              <RoomLink room={crisis} count={counts.climate_crisis} /> · <RoomLink room={solution} count={counts.solution} /> · <RoomLink room={actions} count={counts.actions} />
            </strong>{' '}
            Open any of them.
          </p>
        </div>
      </div>
    </section>
  );
}