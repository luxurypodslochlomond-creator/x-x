import React from 'react';
import SubjectMark from '@/components/climate/SubjectMark';
import NewsKindIcon from '@/components/climate/NewsKindIcon';

// ── A STORY WITH NO PHOTOGRAPH IS NOT A STORY WITH NOTHING ──────────────────────
// Brian, 3 December: "why no images bro — mind visuals can do the coolasfuck." Nineteen of
// the wire's twenty entries carry no picture of their own, so the diary printed as a column
// of sentences and read plainer than the shelf it belongs to.
//
// The record does not answer that with a stock photograph. A picture of somewhere else
// sitting on a story reads as evidence of that story, which is the one lie this record will
// not tell, and it is why the stock library was retired from the record's own plates.
//
// It answers with its own hand. An entry that names its subject wears that subject's drawn
// mark at plate size, on the record's bone — the same drawing the record's own navigation
// uses, so the wire's picture and the record's door are the same mark. An entry that names
// no subject wears the mark of its kind, because the kind is known and nothing more is
// claimed. Neither is a photograph and neither pretends to be.
//
// ── AND THEN BRIAN SAID IT FELT BROKEN, WHICH IT DID ────────────────────────────
// Brian, 3 December: "why does wire feel broken to me?" Because the lead was a pale empty
// box with a small glyph in the middle of it and a line underneath apologising for not being
// a photograph — the exact shape of a picture that failed to load. The mark was right; the
// plate around it was the fault, and the words under it turned a drawing into a missing file.
//
// So the lead's plate is now a printed plate and not a frame: the record's ink, the mark
// drawn large in paper with its one part in signal, and the subject's own name set under it
// in the record's hand. It is the same object as the record's other dark plates — a thing
// printed on purpose, not a hole where a photograph should be. The line beneath it states the
// fact ("no photograph supplied") instead of apologising, because a fact is not a fault.
export default function NewsMarkPlate({ entry, lead = false }) {
  const subject = String(entry?.category || '').trim();
  const label = subject ? subject.replaceAll('_', ' ') : null;
  const size = lead ? 168 : 44;
  return (
    <figure className={`news-mark${lead ? ' news-mark--lead' : ''}`}>
      <span className={`news-mark-plate${lead ? ' news-mark-plate--lead' : ''}`} aria-hidden="true">
        {subject
          ? <SubjectMark subject={subject} size={size} className={lead ? 'text-record-paper' : ''} />
          : <span className="news-mark-kind"><NewsKindIcon kind={entry?.kind} size={size} /></span>}
        {lead && label && <span className="news-mark-name">{label}</span>}
      </span>
      <figcaption className="news-credit">
        {label ? `The record’s mark for ${label}` : 'The record’s mark for this kind of story'}
        {' · no photograph supplied'}
      </figcaption>
    </figure>
  );
}