import React from 'react';
import XEqualsXMathsRows from '@/components/climate/XEqualsXMathsRows';

// ── MOVE THE TOLL ──────────────────────────────────────────────────────────────
// The record's argument about extraction was, until now, one worked example: start with a
// hundred, take a tenth four times, and watch 65.61 of it be left. True, and easy to read
// past — because a reader is told the answer rather than allowed to move the number.
//
// The plot that does let them move it was built with the rest of the workings and then never
// mounted anywhere. So this band is the smallest possible home for it: a heading, the figure,
// and one line putting it back where it belongs, beside the name. The line is the point of
// the whole page in one sentence — set the toll to nothing and the two lines meet, and that
// is all x = x asks of anybody.
export default function XEqualsXTakeNothing() {
  return (
    <section id="move-the-toll" className="covenant-maths" aria-labelledby="toll-heading">
      <div className="covenant-maths-inner">
        <header className="covenant-maths-intro">
          <p className="covenant-kicker">Put your own number in</p>
          <h2 id="toll-heading">Move the toll.</h2>
          <p className="covenant-maths-lead">
            Set what is taken at each pass, and how many passes. The dashed line is what happens
            when nothing is taken: it stays whole.
          </p>
        </header>
        <XEqualsXMathsRows />
        <p className="covenant-maths-scope">
          Four passes at a tenth leaves 65.61 of the original hundred. No finite number of cuts
          ever reaches exactly zero, and none of this measures anybody’s worth — it is arithmetic
          about a fixed amount. x = x has no numbers in it at all. This does, because a claim
          about extraction should survive being counted. Move the toll to zero and the two lines
          meet, which is the whole of what the record asks of anybody.
        </p>
      </div>
    </section>
  );
}