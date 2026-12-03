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
// claimed. Neither is a photograph and neither pretends to be: a mark is the record pointing
// at a story, never a picture of it, and the line under the plate says exactly that.
export default function NewsMarkPlate({ entry, lead = false }) {
  const subject = String(entry?.category || '').trim();
  const label = subject ? subject.replaceAll('_', ' ') : null;
  const size = lead ? 96 : 44;
  return (
    <figure className={`news-mark${lead ? ' news-mark--lead' : ''}`}>
      <span className="news-mark-plate" aria-hidden="true">
        {subject
          ? <SubjectMark subject={subject} size={size} />
          : <span className="news-mark-kind"><NewsKindIcon kind={entry?.kind} size={size} /></span>}
      </span>
      <figcaption className="news-credit">
        {label
          ? <>The record’s mark for {label} · a mark, not a photograph</>
          : <>The record’s mark for this kind of story · a mark, not a photograph</>}
      </figcaption>
    </figure>
  );
}