import React from 'react';

// ── WHAT YOU KEEP, SAID AS IT ACTUALLY IS ──────────────────────────────────────
// Two of these three lines were once not true, and a volunteer would have found out the
// day they wrote their first note. A witness's note is read by the keepers — it is not
// printed under the entry for the world, because the note names a person and says what
// they found, and printing that beside an entry would be a verdict on the origin, which
// this record is not entitled to give. What is public is their line on the roll, and the
// count of what they signed, drawn from the notes themselves.
const KEEP = [
  'Your name on every note you write — and no way to rewrite one afterwards. There is no edit path for a note, and a note is never deleted when a person leaves.',
  'Your name on the roll, with the work counted from your notes themselves, and a card you can hand to anyone who asks.',
  'Your email stays private. It is never on the roll, never beside a note, and kept only to reach you about your own.',
];

const NOT = [
  'No training course, no dashboard to learn, no weekly call to sit through.',
  'No quota, and no word like “content”.',
  'Nothing rewritten under your name. Nothing published as yours that you did not write.',
];

export default function WitnessKeep() {
  return (
    <section className="witness-keep">
      <div>
        <p className="witness-eyebrow">What you keep</p>
        <ul className="witness-list">
          {KEEP.map((line) => (
            <li key={line}>
              <span className="witness-mark-yes" aria-hidden="true">✓</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="witness-eyebrow">What we will not do</p>
        <ul className="witness-list">
          {NOT.map((line) => (
            <li key={line}>
              <span className="witness-mark-no" aria-hidden="true">✕</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}