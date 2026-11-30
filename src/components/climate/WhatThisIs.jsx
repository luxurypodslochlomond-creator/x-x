import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// ── WHAT THIS IS ────────────────────────────────────────────────────────────────
// Brian, 30 November: "you sure the commons needs to be explained coolasfuck style bro?
// Get to it and nothing really explains Bri." He is right, and it is the plainest fault on
// the record: a reader arrives, meets a painting, a voice and four doors, and nowhere on the
// way in does anything say what the thing in front of them actually is. The definitions band
// explains the record's words at the foot of the page; nothing explained the record.
//
// So this is the sentence a stranger needs, in the record's own hand: what it is, what it is
// not, and how you check it without trusting anybody. Full on the way into the record, and
// compact on x = x, because a reader who arrives at the mark needs to know what place the
// mark belongs to before being asked to believe it.
//
// Nothing here is a new claim. Every line is one the record already keeps: names on entries,
// sources that open, corrections printed in the open, seals checked in the reader's browser,
// a public roll of the people who answer for it.

const ANSWERS = [
  {
    n: '01',
    label: 'It is',
    text: 'A record of what is happening to the climate, and of what people are doing about it. Every entry carries the name of the person or body it came from, the date, and a line saying where the claim can be read in full.',
  },
  {
    n: '02',
    label: 'It is not',
    text: 'Not a feed, not a campaign, and not a machine talking to itself. The machine reads and drafts; a person decides. Nothing goes on the wall because a computer said so, and nothing is ranked by who paid.',
  },
  {
    n: '03',
    label: 'You can check it',
    text: 'Follow any entry to its source and read it there. Corrections are printed in the open, with the original still visible. The seals are checked in your own browser, not on our word.',
  },
  {
    n: '04',
    label: 'Who keeps it',
    text: 'Named people on a public roll, who answer for what they publish. The record is guided by Janine Selendy’s work and kept by hand — slower than a feed, and the whole reason to trust it.',
  },
];

export default function WhatThisIs({ compact = false }) {
  return (
    <section className="border-y border-record-ink/25 bg-record-bone px-4 py-8 lg:px-10 lg:py-12">
      <p className="mb-3 font-mono text-[10px] font-black uppercase tracking-[0.34em] text-record-red">
        What this is
      </p>

      <h2
        className="mb-3 font-display font-bold leading-[1.03] text-record-ink"
        style={{
          fontSize: 'clamp(1.5rem, 1.1rem + 2.2vw, 2.5rem)',
          letterSpacing: '-0.022em',
          textWrap: 'balance',
          maxInlineSize: '26ch',
        }}
      >
        It is a record. Not a feed, not a campaign, and not a machine talking to itself.
      </h2>

      <p
        className="mb-6 font-body text-record-ink/80"
        style={{
          fontSize: 'clamp(1rem, 0.95rem + 0.2vw, 1.0625rem)',
          lineHeight: 1.55,
          maxInlineSize: '56ch',
          textWrap: 'pretty',
        }}
      >
        What is happening to the climate, and what people are doing about it — with a name on
        every entry, a way to follow it to the source, and nothing here asking you to take our
        word for it.
      </p>

      {!compact && (
        <div className="grid gap-x-8 gap-y-4 md:grid-cols-2">
          {ANSWERS.map((a) => (
            <div key={a.n} className="border-t border-record-ink/25 pt-2.5">
              <p className="mb-1 flex items-baseline gap-2 font-mono text-[10px] font-black uppercase tracking-[0.22em] text-record-muted">
                <span className="text-record-red">{a.n}</span>
                {a.label}
              </p>
              <p
                className="font-body text-sm leading-relaxed text-record-ink/85"
                style={{ maxInlineSize: '48ch' }}
              >
                {a.text}
              </p>
            </div>
          ))}
        </div>
      )}

      <Link
        to="/ClimateMethod"
        className="mt-6 inline-flex items-center gap-1.5 font-mono text-[11px] font-black uppercase tracking-[0.18em] text-record-red transition-colors hover:text-record-ink"
      >
        How the record is kept
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </section>
  );
}