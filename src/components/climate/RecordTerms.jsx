import React from 'react';
import { Link } from 'react-router-dom';

// ── THE SEVEN THINGS A REVIEWER ASKS, ANSWERED IN ORDER ─────────────────────────
// Brian, 3 December: "can you make sure Harvard can't disagree or any Ivy League host
// please? and any human or intelligence bro from top to bottom."
//
// The honest answer is not more adjectives. An institution does not disagree with a claim it
// can check; it disagrees with a claim it is asked to believe. So this block does the one
// thing that closes the hole: it states the record's rules as rules, in the order a reviewer
// would test them — money, sources, people, what is shown, what is corrected, how to verify
// without trusting us, and what is not claimed at all — and every line opens the page that
// proves it. Nothing here is a promise about the future where a fact will do: the seals are
// already on 93 entries, and the ledger is already public and empty, which is the strongest
// thing it could be.
//
// A word on why this replaces a paragraph rather than sitting under one. The paragraph that
// stood here said the same things in one breath, in the quietest type on the page, and asked
// to be believed. A reviewer reads that as a brochure. A numbered list where each number is
// falsifiable reads as a record — and a document that has already stated its own limits, and
// handed over the tools to check them, is the only kind of document that cannot be dismissed.
//
// It is written for a machine as well as a person, deliberately: a definition list of claim
// and answer, each with one door, is as easy for an intelligence to extract and test as it is
// for a provost to read. No hidden text, no schema tricks — the same seven sentences, the
// same seven doors, for whoever is reading.
const TERMS = [
  {
    n: '01',
    claim: 'Nothing here is bought.',
    body: 'No advertising, no sponsorship, and money never buys a place on the record. Every payment that moves is printed with the payer, the amount, the fee taken on the way and the receipt — and the ledger is public whether it is full or empty.',
    to: '/ClimateLedger',
    door: 'Every payment, printed',
  },
  {
    n: '02',
    claim: 'Every entry carries its source.',
    body: 'A solution, a crisis, an action or a story goes on only with a link to the original. If that link cannot be opened, the entry waits for a person rather than being published on a promise.',
    to: '/ClimateMethod',
    door: 'How an entry is made',
  },
  {
    n: '03',
    claim: 'A person stands behind every check, and the roll is public.',
    body: 'Spam is screened automatically, but a check is not a machine’s word: anything unclear waits for a named human, and everyone who checks this record is listed with what they checked.',
    to: '/ClimateRoll',
    door: 'The people who check it',
  },
  {
    n: '04',
    claim: 'Nothing is printed that the record cannot show.',
    body: 'No borrowed photograph standing in for an entry, no location finer than a rough region, no number we were not given. Where the record does not know something, it says so instead of filling the space.',
    to: '/ClimateMethod',
    door: 'What an entry carries',
  },
  {
    n: '05',
    claim: 'When it is wrong, it is corrected in the open.',
    body: 'A correction is printed on the entry and on the corrections list, with what was wrong, who put it right and when. The original stays visible, because a wrong name quietly swapped teaches a reader nothing.',
    to: '/ClimateMethod#corrections',
    door: 'The corrections list',
  },
  {
    n: '06',
    claim: 'You do not have to trust us to check us.',
    body: 'Every entry is fingerprinted, and the check runs in your own browser rather than on our server — so the proof does not depend on anybody here telling the truth.',
    to: '/ClimateSeals',
    door: 'Check the seals yourself',
  },
  {
    n: '07',
    claim: 'And what it does not claim.',
    body: 'This is not research, not a peer review and not a verdict. It is a record of what was published, where, and what was done about it — and it holds no more than it can show.',
    to: '/ClimateForReview',
    door: 'Read it as a reviewer would',
  },
];

export default function RecordTerms() {
  return (
    <section className="record-terms max-w-[70ch]" aria-labelledby="record-terms-head" data-record-terms="seven">
      <h3
        id="record-terms-head"
        className="mb-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-record-signal"
      >
        What this claims — and what it does not
      </h3>
      <dl className="mt-3">
        {TERMS.map(({ n, claim, body, to, door }) => (
          <div key={n} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 border-t border-record-paper/20 py-4" data-term={n}>
            <span className="pt-[3px] font-mono text-[11px] font-bold tabular-nums text-record-signal">{n}</span>
            <div>
              <dt className="text-[16px] font-bold leading-snug text-record-paper">{claim}</dt>
              <dd className="mt-1.5 text-[14px] leading-[1.7] text-record-paper/75">
                {body}{' '}
                <Link
                  to={to}
                  className="whitespace-nowrap text-record-signal underline decoration-record-signal/50 underline-offset-2 hover:decoration-record-signal"
                >
                  {door} →
                </Link>
              </dd>
            </div>
          </div>
        ))}
      </dl>
      <p className="mt-4 border-t border-record-paper/20 pt-4 text-[13px] leading-[1.7] text-record-paper/70">
        If you are checking this record for an institution, a funder or a host, the same seven
        answers are written out in one place, in the order you would ask them, including what
        is still unfinished.
      </p>
    </section>
  );
}