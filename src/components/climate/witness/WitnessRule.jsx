import React from 'react';

// The rule the whole place stops at, printed as the biggest thing on the page. It used to
// be a solid black panel, which made it look like a warning label stuck onto a leaflet. A
// sentence that big needs no box around it — only rules above and below, and the record's
// red on the full stop.
export default function WitnessRule() {
  return (
    <section className="witness-rule" aria-labelledby="witness-rule-line">
      <p className="witness-eyebrow">The one rule</p>
      <p id="witness-rule-line" className="witness-rule-line">No source, no entry<em>.</em></p>
      <p className="witness-rule-note">
        If a claim can’t be traced to something outside this record, it doesn’t go up. There
        are no exceptions, and there is no version of that sentence where we are the
        exception.
      </p>
    </section>
  );
}