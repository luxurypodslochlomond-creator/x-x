import React from 'react';
import { Link } from 'react-router-dom';
import { MarkLens, MarkSeal, MarkMethod } from '@/components/climate/RecordFootMarks';

// ── THE THIRD NUMBERED LIST IN A ROW ──────────────────────────────────────────
// Brian, 3 December: "why x=x in places not feel coolasfuck and feels normal test bro and
// not us?" He was feeling something exact again. The words on this band were always the
// record's; the furniture was not. From here down the page was kicker, red heading,
// paragraph, numbered list, text link — and this was the second of three bands in a row
// wearing that same template, which is the shape of a form, not of a record.
//
// So the tools stop being a numbered list and become what they are on every other room of
// the record: doors with marks. The lens for search, the seal for the fingerprint, the
// method's mark for how publication is decided. Nothing is reworded and nothing is added —
// the same three sentences, with the record's own drawing beside each one, so a reader can
// see what the tool is before reading what it does.
const THREE = [
  { name: 'Follow the answer to its sources.', body: 'Search the record. Follow the entries an answer cites. Read the original sources and decide what they actually support.', to: '/ClimateSearch', Mark: MarkLens },
  { name: 'Check the saved content yourself.', body: 'Compare an entry’s SHA-256 fingerprint in your own browser. A matching seal checks the saved content, not whether its claims are true.', to: '/ClimateSeals', Mark: MarkSeal },
  { name: 'See how publication is decided.', body: 'The method names the screening process, unsigned entries and the gaps still to close. Automatic clearance is not independent verification.', to: '/ClimateMethod', Mark: MarkMethod },
];

export default function XEqualsXArrangement() {
  return (
    <section id="arrangement" className="covenant-arrangement" aria-labelledby="arrangement-heading">
      <div className="covenant-arrangement-inner">
        <p className="covenant-kicker">Technology · accountability</p>
        <h2 id="arrangement-heading">How the tools are used.</h2>
        <p>AI assists search, screening and translation. It can make mistakes; automatic screening is not independent verification. Brian Hughes builds the platform with BASE 1, the name used here for the AI assistant.</p>
        <ul className="covenant-tools">
          {THREE.map(({ name, body, to, Mark }) => (
            <li key={name}>
              <Link to={to} className="covenant-tool">
                <span className="covenant-tool-mark" aria-hidden="true"><Mark size={40} /></span>
                <span className="covenant-tool-name">{name} <span aria-hidden="true">→</span></span>
                <span className="covenant-tool-body">{body}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="covenant-platform-part">
          <p><strong>Technical capability is not editorial authority.</strong> A machine does not speak for a community or an artist. We remain responsible for what we build and publish. The code is public for inspection.</p>
        </div>
        <a href="https://github.com/luxurypodslochlomond-creator/x-x" target="_blank" rel="noopener noreferrer" className="covenant-text-link">Inspect the public code <span aria-hidden="true">↗</span><span className="sr-only"> (opens a new tab)</span></a>
      </div>
    </section>
  );
}