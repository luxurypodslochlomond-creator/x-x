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
// and answered in five short parts: what the machine did, what it did not do, why using it
// is not the thing this record is against, the cost, and the only test worth offering. No
// defence of AI as a technology, because the record does not need one and should not give
// one. The claim is narrower than that: a tool was used, a person holds the authority, and
// nothing here asks to be believed on either of their words.
//
// ── AND IT IS NOT A WARNING NOTICE ─────────────────────────────────────────────
// Brian, 3 December: "there is no danger you are an AI assistant bro, pure love intention…
// need to be coolasfuck on this page, not just walls of text." He was reading the shape of
// the thing rather than the words, and the shape was the fault: five long paragraphs on the
// same paper slab as the band above them, opening with a question that sounds like a charge
// being read out. A page that answers the AI question defensively has already conceded that
// something needs defending.
//
// So the answer is set as an answer. One word, at the size a yes deserves, with the receipt
// under it — then the five parts as a numbered ledger: a figure, a name in capitals, a rule
// between each, so a reader can take them in one at a time instead of walking into a wall.
// Not one sentence is cut. The words were never the problem; the form was.
const PARTS = [
  {
    head: 'What it did.',
    body: 'It drafted sentences, helped organise the record, assisted with source checks, and built parts of the platform. It also assists screening, search and translation. That is real work and it is credited as machine assistance. It is not independent evidence or a human editorial signature.',
  },
  {
    head: 'What screening decides.',
    body: 'Some entries can be published after automatic screening, without a person reading them first. Drawings submitted to the Wall wait for a custodian. Neither route turns a model’s output into independent evidence or a human signature. People remain responsible for the publication rules and decisions.',
  },
  {
    head: 'Why that is not a contradiction.',
    body: 'Using a tool does not put the work beyond criticism. Credit, permission, access, resource costs and who answers for publication still matter. These are commitments to examine in practice, not guarantees conferred by the way the platform was built.',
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
    <section id="the-ai-question" className="covenant-ai" aria-labelledby="ai-question-heading">
      <div className="covenant-ai-inner">
        <p className="covenant-kicker">Asked, and answered</p>
        <h2 id="ai-question-heading">You built this with BASE 1. So why believe any of it?</h2>

        <div className="covenant-ai-answer">
          <p className="covenant-ai-yes" aria-hidden="true">Check.</p>
          <p className="covenant-ai-line">
            Neither a person’s confidence nor a machine’s fluency is evidence. This record was built with BASE 1;
            it assists search, screening and translation. Judge the claims by their sources, the decisions by
            who made them, and the rules by what they actually do.
          </p>
        </div>

        <ol className="covenant-ai-parts">
          {PARTS.map(({ head, body }, index) => (
            <li key={head}>
              <span className="covenant-ai-num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <strong>{head}</strong>
                <p>{body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="covenant-inline-links">
          <a href="#machine" className="covenant-text-link">Read BASE 1’s own note ↓</a>
          <Link to="/ClimateMethod" className="covenant-text-link">How publication is decided →</Link>
        </div>
      </div>
    </section>
  );
}