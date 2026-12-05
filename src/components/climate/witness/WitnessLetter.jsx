import React from 'react';
import { Link } from 'react-router-dom';

// ── THE OPENING, SET AS A LETTER ────────────────────────────────────────────────
// Because that is what it is: one person who keeps this record writing to one person who
// might give it an hour. The page used to open with a definition — "a witness is a
// source-checking volunteer, not a separate kind of checker" — which answered a question
// nobody had asked yet and sounded like a staff handbook. The definition is still on the
// page, further down, where a person actually needs it.
export default function WitnessLetter() {
  return (
    <section className="witness-letter">
      <p className="witness-first">We can’t check this record ourselves and then call it checked.</p>
      <p className="witness-body">
        Everything here stands on somebody else’s work — a paper, a ministry, a journal, a
        person standing in the place it happened. We point at that work. What we can’t do is
        be the second pair of eyes on it, because a record that signs its own homework is a
        noticeboard with a letterhead.
      </p>
      <p className="witness-body">
        So we ask strangers. That is the whole of it. You are not joining anything: there is
        no badge, no course, and nobody will ever ring you. Somebody opens a source, reads it
        properly, and writes down what it actually says.
      </p>
      <p className="witness-sign">The people who keep this record</p>
      <p className="witness-other">
        Here to decide whether to trust any of this instead?{' '}
        <Link to="/check">That’s the other door →</Link>{' '}
        No invitation needed, and nothing to join.
      </p>
    </section>
  );
}