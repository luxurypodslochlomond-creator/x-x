import React from 'react';
import { Link } from 'react-router-dom';
import XEqualsXDoors from '@/components/climate/XEqualsXDoors';
import { COVENANT } from '@/components/climate/xEqualsXCopy';
import { MarkMethod, MarkSeal, MarkCovenant, MarkPrivacy, MarkRoll } from '@/components/climate/RecordFootMarks';

export default function XEqualsXClosing() {
  return (
    <section className="covenant-future" aria-labelledby="who-comes-after">
      <div className="covenant-future-inner">
        <p className="covenant-kicker">Purpose</p>
        <h2 id="who-comes-after">For the work beyond this page.</h2>
        {/* ── AN AIM WITH NOBODY IN IT ────────────────────────────────────────────────
            It said "To make climate evidence, critical art and practical responses available
            to people doing the work." That is an okay note: no agent, no place, no cost, and
            the word "available" doing all the work. Anything is available. The sentence says
            where the work is going instead, which is the only part that can be checked. */}
        <p>Everything here is meant to leave this page in somebody’s hands: the evidence, the drawings, the responses that worked.</p>
        <p className="covenant-future-strong"><strong>A public record is a tool, not an outcome.</strong> Its value depends on what people can use, challenge and act on. A growing collection is not evidence of environmental change.</p>
        <XEqualsXDoors
          label="How the record works, and how to check it"
          doors={[
            { name: 'How it works', detail: 'The method, in the open.', to: '/ClimateMethod', Mark: MarkMethod },
            { name: 'Check a seal', detail: 'Run it in your own browser.', to: '/ClimateSeals', Mark: MarkSeal },
            { name: 'The commitments', detail: 'What we promise, in writing.', to: '/ExtractionProofCovenant', Mark: MarkCovenant },
          ]}
        />
        {/* ── WHO IT IS FOR, SAID ONCE ────────────────────────────────────────────────
            This line was written on 26 November and has never been printed anywhere on the
            page: it sat in the copy file, used by nothing. Brian asked twice for the people
            who come after us to be in the argument, and the one sentence that says it was
            the one sentence missing. It goes last, after the doors, because it is not a
            promise to a reader — it is who the whole thing is for. */}
        <p className="covenant-future-strong">{COVENANT.dedication}</p>
      </div>
      <div className="covenant-small-print">
        <p className="covenant-makers-heading">Built with BASE 1. Human responsibility, on the record.</p>
        <p>This work did not begin with BASE 1. Janine’s life’s work gives it direction. Researchers, communities and artists made the work it points to. The record was built by a person and an intelligence together, and that intelligence is named on it: BASE 1, printed wherever it worked. The source work keeps its own authors.</p>
        <details className="covenant-provenance">
          <summary>Who made what, and who is accountable</summary>
          <div>
            <p>BASE 1 drafted, organised, checked links and built the platform, and it assists search, screening and translation. These contributions are named so they can be questioned, not presented as scientific validation. No machine output counts as independent verification or a person’s sign-off.</p>
            <p>People decide what stays and are accountable for what is published. The method discloses automatically cleared and unsigned entries. Machine readings of drawings are labelled separately from the artist’s own words.</p>
            <Link to="/ClimateMethod">Read the editorial account →</Link>
          </div>
        </details>
        <p>A seal checks a saved version, not whether a claim is true. This is not a confidential whistleblowing service.</p>
        <p>Long-term stewardship still needs people and clear agreements. Open licences allow reuse under their terms; they cannot guarantee that a service stays online or prevent every misuse.</p>
        <XEqualsXDoors
          label="Accountability and origins"
          doors={[
            { name: 'What we keep', detail: 'Privacy, in plain words.', to: '/ClimatePrivacy', Mark: MarkPrivacy },
            { name: 'Our commitments', detail: 'The covenant.', to: '/ExtractionProofCovenant', Mark: MarkCovenant },
            { name: 'The people checking', detail: 'The roll, in their words.', to: '/ClimateRoll', Mark: MarkRoll },
          ]}
        />
        <p className="covenant-code-line">
          <a href="https://github.com/luxurypodslochlomond-creator/x-x" target="_blank" rel="noopener noreferrer">Public code ↗<span className="sr-only"> (opens a new tab)</span></a>
        </p>
        <p>Our own words: <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0 ↗</a>. Code: <a href="https://www.gnu.org/licenses/agpl-3.0.html" target="_blank" rel="noopener noreferrer">AGPL-3.0 ↗</a>. Other people’s work keeps its own rights and credits.</p>
      </div>
    </section>
  );
}