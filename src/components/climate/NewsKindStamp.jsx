import React from 'react';
import stampFor from '@/components/climate/kindStamp';

// ── THE KIND OF SIGNAL IS A STAMP, NOT A DOT ────────────────────────────────────
// Brian, 19 November: "when click on signals feels dead bro and lifeless why bro? not
// resonating at all with me." The answer was a six-pixel square: every signal on the page
// announced what kind it was with a dot smaller than a full stop, which at phone size is
// simply not there. A page where nothing is printed cannot resonate — it is a list of
// sentences at one weight.
//
// So the kind is a printed word: the record's heading face, bold, upper case, tracked,
// underscored in the kind's own ink — the same stamp the record's own cards wear, because
// a crisis is a crisis in every room it appears in.
//
// ── AND THE SAME WORDS ────────────────────────────────────────────────────────
// Brian, 26 November: "record page and wire mention different words … not making sense to
// me." He was right: the record said Solutions, Crises and Actions, and the Wire stamped
// the same three kinds of thing Emergency, Milestone and Initiative. The stored ids stay
// exactly as they are (emergency, milestone, initiative) because they are in the records,
// the filters and the submitted entries — renaming them is a migration for a word nobody
// sees. The word and the ink both come from kindStamp.js now, which the record's own stamp
// reads as well, so the two can never drift apart again.
export default function NewsKindStamp({ kind }) {
  const { word, tone } = stampFor(kind);
  return <span className={`news-stamp ${tone}`}>{word}</span>;
}