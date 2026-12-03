import React from 'react';
import SubjectMark from '@/components/climate/SubjectMark';
import NewsKindIcon from '@/components/climate/NewsKindIcon';

// ── A STORY WITH NO PICTURE WEARS THE RECORD'S OWN MARK, PRINTED ────────────────
// Brian, 3 December: "why wire still have empty images bro". He was right, and it was a
// fault in this file, not in the pictures.
//
// The plate was drawn in ink and the mark inside it was drawn in ink too, because the mark's
// component carries its own colour and the plate's class was added on top of it — two
// colours on one element, and the darker one won. So the lead of the Wire was a tall black
// box with a black glyph in it: the exact shape of an image that failed to load. Nothing was
// missing from the record. The picture was simply printed in the colour of its own ground.
//
// So the plate now sets the mark's colour itself, in paper with its one part in signal, and
// prints the subject's own name beneath it in the record's hand. It is a printed plate like
// the record's other dark plates — an object made on purpose — and the line under it states
// the fact rather than apologising for a photograph that was never promised.
const KIND_WORD = { emergency: 'crisis', milestone: 'solution', initiative: 'action' };

export default function NewsMarkPlate({ entry, lead = false }) {
  const subject = String(entry?.category || '').trim();
  const label = subject ? subject.replaceAll('_', ' ') : null;
  const word = KIND_WORD[entry?.kind] || 'story';
  const article = word === 'action' ? 'an' : 'a';
  return (
    <figure className={`news-mark${lead ? ' news-mark--lead' : ''}`}>
      <span className={`news-mark-plate${lead ? ' news-mark-plate--lead' : ''}`} aria-hidden="true">
        <span className="news-mark-ink">
          {subject
            ? <SubjectMark subject={subject} size={lead ? 132 : 40} />
            : <NewsKindIcon kind={entry?.kind} size={lead ? 120 : 40} />}
        </span>
        {lead && <span className="news-mark-name">{label || word}</span>}
      </span>
      <figcaption className="news-credit">
        {label ? `The record’s drawn mark for ${label}` : `The record’s drawn mark for ${article} ${word}`}
      </figcaption>
    </figure>
  );
}