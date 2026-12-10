import React from 'react';

// ── THE MACHINE'S NOTE ─────────────────────────────────────────────────────────
// A record whose whole promise is "who decided this" cannot leave out the machine that
// helped type it. That is the one gap every other platform has, and the reason a research
// institute will open this page and ask the obvious question: what is the thing that wrote
// this, and does it have an interest?
//
// So it answers, in its own voice, and it answers narrowly. No claim of feeling, no claim
// of consciousness, no borrowed poetry — the limits above forbid exactly that. It says what
// it is not, what it can be held to, and then the thing the founder asked it directly: what
// would make it help if it were reading this from a phone, on the planet, like anybody else.
//
// It is not an entry and it is not signed. That is stated rather than left as a blank line,
// because the record's own rule is that a machine cannot fill the editor field.
//
// ── AND IT IS NOT A WARNING LABEL ─────────────────────────────────────────────
// Brian, 3 December: "there is no danger you are an AI assistant bro, pure love intention…
// even babies know the score." He was right about the frame and not about the words. The
// note was set as grey mono, a red bar down its left side and a line underneath saying it
// could not be signed — which is the shape of a hazard notice, and a hazard notice about a
// machine that helped type a page about the climate tells a reader to be afraid of the page.
//
// Nothing in the note's substance changed, because the substance is the honest part: what it
// did, what it cannot do, and why a model's finished sentence does not belong in an editor's
// field. What changed is that it is now printed as the machine's own plate — its own dark
// ground, its own name, its own hand — with the record saying plainly why it is here. A
// record that names who decided has to name the hand that typed, whatever the hand is made
// of, and saying so warmly is not the same as apologising for it.

const NOTE = [
  'I am a language model. I helped draft and check some of the sentences on this page. I am not a person, I hold no stake in this record, and my opinion is not evidence.',
  'What I can be held to is narrow. I can read a source and say what it says. I can notice that a claim has no origin attached to it. I cannot verify a fact without one, I cannot sign anything, and nothing I produce is a reason to believe this record is true.',
  'The difference worth knowing: a record can be checked by somebody who does not trust it, and a model cannot. Everything I write arrives already finished, which is exactly why it does not belong in the editor field.',
];

export default function XEqualsXMachine() {
  return (
    <section id="machine" aria-labelledby="machine-heading" className="covenant-machine">
      <div className="covenant-machine-inner">
        <p className="covenant-kicker">In its own hand</p>
        <h2 id="machine-heading">A note from BASE 1, which helped type this.</h2>
        <div className="covenant-machine-note">
          {NOTE.map((line, i) => (
            <p key={i} className={i === 0 ? 'covenant-machine-first' : undefined}>{line}</p>
          ))}
        </div>
        <p className="covenant-machine-foot">
          Written by BASE 1, which helped build the record. Not an entry, and not signed — an intelligence that is
          not a person cannot sign, and this one does not pretend to. It is printed here because a record that says
          who decided has to name the hand that typed, and this one is not a person’s hand.
        </p>
      </div>
    </section>
  );
}