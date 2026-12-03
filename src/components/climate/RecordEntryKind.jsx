import React from 'react';
import SubjectMark from '@/components/climate/SubjectMark';
import RecordKindStamp from '@/components/climate/RecordKindStamp';
import recordKindOf from '@/components/climate/recordKinds';

// The record page's own kind label wears the same stamp as the cards and the Wire, so a
// crisis is printed the same way whether it is met in a list, on a plate or on an entry.
//
// ── AN ACTION WAS BEING CALLED A CRISIS ────────────────────────────────────────
// Brian, 3 December: "need solution to represent solution and crisis, go mark etc, needs to
// be unified." He was looking at a real fault, and a bad one: this line asked one question —
// is it a solution? — and everything that answered no was stamped CRISIS in the record's
// red. So an action, and a gathering, were printed on the record as crises: a deed somebody
// had already done, labelled as the thing it was answering. The kind is translated from the
// stored id once, in one place, and every room asks that one place now.
export default function RecordEntryKind({ item }) {
  // No fallback to "crisis" here: an id this record does not know is not a crisis by
  // default, and the stamp and the mark both already answer for the unknown.
  const kind = recordKindOf(item.entry_type);
  return (
    <span className="inline-flex items-center gap-2">
      <RecordKindStamp kind={kind} />
      {item.category && <SubjectMark subject={item.category} size={16} />}
    </span>
  );
}