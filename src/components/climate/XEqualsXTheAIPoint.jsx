import React from 'react';
import { Link } from 'react-router-dom';

// ── THE QUESTION THAT COMES FIRST ──────────────────────────────────────────────
// Brian, 29 November: "what if someone asks us to defend the AI point and we've used
// so-called artificial intelligence to build this?"
//
// The page answered it sideways. The arrangement band said tools assist search, screening
// and translation, and then moved on to the tests — which is the answer to "can I check
// this", not to "you built it with a machine, so why should I believe a word of it".
//
// So the challenge is printed as the challenge, in the words a person would actually use,
// and answered in four short parts: what the machine did, what it did not do, why using it
// is not the thing this record is against, and the only test worth offering. No defence of
// AI as a technology, because the record does not need one and should not give one. The
// claim is narrower than that: a tool was used, a person holds the authority, and nothing
// here asks to be believed on either of their words.
//
// The machine's own note follows this band, which is where it was written to go and where
// it has never been until now.

const PARTS = [
  {
    head: 'What it did.',
    body: 'It typed. It drafted sentences I then cut, argued with or threw away. It read sources back to me, screened incoming entries for spam and harm, and carried the record into languages I cannot read myself. That is a long list of work, and not one item on it is authorship.',
  },
  {
    head: 'What it did not do.',
    body: 'It did not decide what goes on the record. A drawing sent to the wall is always written as a draft and waits for a keeper. An entry of any other kind is screened by the machine and, if nothing in it is flagged, stands on the record without a person reading it first — that limit is printed on the method page rather than hidden here. Automatic clearance is not a signature. The machine cannot sign, it holds no stake, and it is not a source — and where its words are kept, they are kept apart from a person’s and labelled as its own.',
  },
  {
    head: 'Why that is not a contradiction.',
    body: 'This record is against extraction: of people’s work, of their data, of the planet. It is not against tools. A pen did not write the letter and a word processor did not write the book. What turns a tool into an extractor is who holds the authority at the end of it, and whether anybody can be argued with. Here somebody can: a name is on this page, the code is public, and every entry is meant to carry its sources — the ones that do not are marked as gaps rather than quietly kept.',
  },
  {
    head: 'The cost we are not hiding.',
    body: 'Running a model uses electricity, and a record about the climate does not get to pretend its tools are weightless. We have no measured figure for what building this used, and we will not invent one. What we can say is that a tool with a cost should be spent on work worth the cost, and named every time it is used.',
  },
  {
    head: 'The test I would offer.',
    body: 'Do not believe this because of how it was made, and do not disbelieve it for the same reason. Open an entry and follow it to its source. Run the seal in your own browser. Read the code. If the record does not survive that, it does not deserve to.',
  },
];

export default function XEqualsXTheAIPoint() {
  return (
    <section id="the-ai-question" className="covenant-arrangement" aria-labelledby="ai-question-heading">
      <div className="covenant-arrangement-inner">
        <p className="covenant-kicker">Asked, and answered</p>
        <h2 id="ai-question-heading">You built this with AI. So why believe any of it?</h2>
        <p>
          It is the first question in the room and the last one in the email, and it deserves a straight answer
          instead of a paragraph about tools. Yes: this record was built with an AI assistant, and it uses one to
          search, screen and translate. Saying otherwise would be the first dishonest sentence on the page.
        </p>
        {PARTS.map(({ head, body }) => (
          <p key={head}>
            <strong>{head}</strong> {body}
          </p>
        ))}
        <div className="covenant-inline-links">
          <a href="#machine" className="covenant-text-link">Read the machine’s own note ↓</a>
          <Link to="/ClimateMethod" className="covenant-text-link">How publication is decided →</Link>
        </div>
      </div>
    </section>
  );
}