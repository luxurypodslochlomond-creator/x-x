import React from 'react';
import stampFor from '@/components/climate/kindStamp';
import { KindMark } from '@/components/climate/RoomMarks';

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
// ── AND THE STAMP CARRIES THE MARK ITSELF ──────────────────────────────────────
// Brian, 3 December: "you sure the wire has marks symbols colours cartoons all coolasfuck
// as well as all entries bro." Every entry printed the kind as a word and nothing else, so
// a row was a line of type with a colour under it and no drawn mark of its own — the one
// thing the record's own cards have always had. The mark is now cut into the stamp, in the
// record's ink with its one red part, and the word keeps the kind's colour. One object, one
// hand, on every entry: the lead, every row, and the full account.
export default function NewsKindStamp({ kind, withMark = false }) {
  const { word, tone } = stampFor(kind);
  return <span className={`news-stamp ${tone}`}>
    {withMark && <KindMark kind={kind} size={16} />}
    {word}
  </span>;
}