import React from 'react';
import '@/components/climate/naming-words.css';

/* ── THREE WORDS, THREE JOBS ───────────────────────────────────────────────────
   Brian, 10 December: "the commons is for all of us and the name of us as well as x = x
   ... can put things on the record ... on the record feels right bri, trying to make it
   easy for my brain to use."

   He had found the real fault, and it was not a styling one. One word was doing two jobs:
   The Commons was the sign on the door AND the name of the people, so neither meaning
   could ever settle. A place called by the same word as the crowd standing in it will
   always feel slightly wrong, however well it is drawn.

   ── AND THEN: "DOESN'T FEEL ALIVE" ───────────────────────────────────────────
   The first version of this section answered the naming and answered nothing else: three
   paragraphs of explanation on a page whose whole point is that a mark means something.
   Brian read it and said the page does not feel alive or connected. Of course it didn't.
   It was a dictionary entry.

   So each word is a thing now, not a definition: its own drawn mark, its own line, and
   the three of them hanging off one unbroken thread — the same hairline the gestures and
   the definitions hang from, so this reads as part of the record rather than as a memo
   laid over it. The thread runs down through the gaps on a phone and sideways between the
   three on a wider screen. Nothing here is decoration: the mark on the left is a page with
   its last line signed in red, the middle one is a crowd where one of them is red because
   no one is above anyone, and the right one is the mark itself.

   The last line is the one that should stop his brain spinning, so it is set as the
   record's own stamp — a ruled line and a sentence, the way the record ends a section. */

const INK = 'currentColor';

const MARKS = {
  /* A page, and the last line of it signed in red. */
  record: (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <g fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round">
        <path d="M4 8.5h24" />
        <path d="M4 15h24" />
        <path d="M4 21.5h13" />
      </g>
      <path d="M21 21.5h7" fill="none" stroke="#b3261e" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  ),
  /* A crowd, all at one level, and one of them in red because that one is you. */
  commons: (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <g fill={INK}>
        <circle cx="8" cy="9.5" r="2.5" />
        <circle cx="16.5" cy="7.5" r="2.2" />
        <circle cx="25" cy="10.5" r="2.4" />
        <circle cx="5.5" cy="18.5" r="2.3" />
        <circle cx="19.5" cy="16.5" r="2.6" fill="#b3261e" />
        <circle cx="27" cy="20" r="2.2" />
        <circle cx="11" cy="25.5" r="2.4" />
        <circle cx="22" cy="25" r="2.3" />
      </g>
    </svg>
  ),
  /* x = x, with the equals carrying the weight. */
  mark: (
    <svg viewBox="0 0 40 26" aria-hidden="true" focusable="false">
      <g fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round">
        <path d="M3 7l8 8M11 7l-8 8" />
        <path d="M29 7l8 8M37 7l-8 8" />
      </g>
      <g fill="none" stroke="#b3261e" strokeWidth="2.4" strokeLinecap="round">
        <path d="M15 10.5h10" />
        <path d="M15 15.5h10" />
      </g>
    </svg>
  ),
};

const WORDS = [
  {
    name: 'The Record',
    mark: MARKS.record,
    job: 'The thing. What happened, when, who says so, and who signed it. If it is on the record, it cannot be quietly taken back.',
  },
  {
    name: 'The Commons',
    mark: MARKS.commons,
    job: 'Us. Everyone it belongs to, which is everyone. Nobody’s property and nobody’s product.',
  },
  {
    name: 'x = x',
    mark: MARKS.mark,
    job: 'The law it is kept by. No one above anyone. Not the founder, not a funder, not the machine.',
  },
];

export default function XEqualsXNaming() {
  return (
    <section id="three-words" className="covenant-identity naming-words" aria-labelledby="three-words-heading">
      <p className="covenant-kicker">Which word means what</p>
      <h2 id="three-words-heading">Three words, three jobs.</h2>

      <div className="naming-thread">
        {WORDS.map((word, index) => (
          <article className="naming-plate" key={word.name} style={{ '--i': index }}>
            <span className="naming-mark" aria-hidden="true">{word.mark}</span>
            <h3 className="naming-name">{word.name}</h3>
            <p className="naming-job">{word.job}</p>
          </article>
        ))}
      </div>

      <p className="naming-stamp">
        You put things on the record.{' '}
        <span className="naming-stamp-red">You are the Commons.</span>
      </p>
      <p className="naming-stamp-note">
        The mark is what stops the first from being sold out from under the second.
      </p>

      {/* ── WHAT THE MARK MEANS, SAID ONCE ────────────────────────────────────────
          This was a band of its own, headed "Us included.", and it opened by repeating the
          third plate word for word: "No one above anyone. Not the founder, not a funder,
          not the machine." Brian, 11 December: "simplify coolasfuck x=x". A page that says
          its own law twice is asking to be skimmed.

          So the band is folded in here and the repeated line is gone. What is left is the
          two things the three plates could not say: what a person's worth is not, and that
          a name is not proof — ours included. The hero's "What the mark means ↓" still
          lands on this block, which is exactly what it always promised. */}
      <div id="why-the-name" className="naming-meaning">
        <p>Your worth is not your wealth, passport, title or following. No life is disposable. That is what the mark means here, not something an equation can prove.</p>
        <p className="covenant-identity-strong"><strong>A name is not proof. Ours either.</strong> Equal dignity does not make every claim equally true. Follow the evidence. Question the record.</p>
      </div>
    </section>
  );
}