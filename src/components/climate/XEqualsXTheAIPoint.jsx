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
    body: 'BASE 1 helped build the platform, drafted text, summarised sources, screened submissions, and assisted translation. Those contributions are disclosed. A generated sentence is not evidence; people remain responsible for the words they publish.',
  },
  {
    head: 'What it did not do.',
    body: 'A machine cannot give a human sign-off. Drawings wait for a custodian. Other entries may pass automatic screening and appear before a person reads them; the method discloses that limit. Automatic clearance is not verification or a signature. Machine readings of drawings are kept apart from the artist’s own words and labelled.',
  },
  {
    head: 'What naming a tool does not settle.',
    body: 'Using a tool does not put us outside the problems this page names. AI has material costs and contested data and labour practices; this page cannot certify the whole supply chain. Naming the tool and keeping a person accountable are obligations, not proof of innocence.',
  },
  {
    head: 'The cost we are not hiding.',
    body: 'Running models and hosting this record use electricity. We have no measured energy, water or emissions footprint for building or operating it, so we cannot claim a saving or call it impact-free. Its purpose does not cancel that cost.',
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

        {/* ── ONE WORD, AT THE SIZE IT DESERVES ────────────────────────────────────
            The answer to the question the page is named for is not a paragraph. It is yes,
            said once and plainly, with the receipt underneath — and then the five parts,
            where a reader can count them. The word is hidden from a screen reader because
            the sentence below it already opens with it; nothing is said twice aloud. */}
        <div className="covenant-ai-answer">
          <p className="covenant-ai-yes" aria-hidden="true">Check.</p>
          <p className="covenant-ai-line">
            It is the first question in the room and the last one in the email, and it deserves a straight answer
            instead of a paragraph about tools. This record was built with BASE 1, and it is used to search, screen
            and translate. Saying otherwise would be the first dishonest sentence on the page.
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