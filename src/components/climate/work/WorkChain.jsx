import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// ── THE SPINE · HOW THE SEVEN LINKS HOLD ───────────────────────────────────────
// The bands before and after this one each describe a part. This band is the part that is
// almost never shown: the joins. Seven links, in the order a single fact travels through the
// record — made, sourced, opened, sealed, reported, drawn, paid, checked — and each one is a
// page that exists rather than a promise that something will do it later.
//
// It is set as a chain and not as cards, because cards say "seven features" and a chain says
// what is actually true: take one link out and the rest of it is worth nothing.
const LINKS = [
  {
    n: '01',
    mark: 'source_url · refused at the door without it',
    head: 'An entry is made, and it cannot reach the record without its origin.',
    line: 'A story will not pass the record’s own door without the body that published it and the link to it; a solution will not pass without the link; an action without either a source or a way to reach the people doing it. The tables refuse a stranger outright — entries arrive through the review door, which decides draft or live — so nobody can put a line on the record by declaring it published. Each entry also says how well it is known: one origin, two that agree, or the body’s own record.',
    to: '/TogetherChangeClimate',
    door: 'The three doors',
  },
  {
    n: '02',
    mark: 'resolves · blocked · dead · unreachable',
    head: 'The source is opened, and what came back is published.',
    line: 'Every address the record prints is knocked on, and the answer is printed beside the entry — including the ones that are broken. Four answers are kept apart: the page opened, the site refused a machine, the page has genuinely gone, or the site did not answer. A sign-in wall is never called a dead source, because calling a good source broken is its own kind of lie.',
    to: '/ClimateMethod',
    door: 'The method',
  },
  {
    n: '03',
    mark: 'sealed · checked in your browser',
    head: 'The entry is fingerprinted, and you run the check, not us.',
    line: 'Each entry is sealed when it is signed, and the check happens in the reader’s own browser rather than on our server. That is the whole difference between "we say it has not been changed" and "you can see that it has not been changed".',
    to: '/ClimateSeals',
    door: 'The seals',
  },
  {
    n: '04',
    mark: 'about_entry_id · resolved server-side',
    head: 'The wire reports what changed since, and it is tied back to the entry.',
    line: 'A story names the entry it is about, and the record’s own server decides whether that entry exists rather than taking a browser’s word for it. So a reader on a story can open the thing it reports, and a reader on the entry can see what the world has said since.',
    to: '/ClimateWire',
    door: 'The wire',
  },
  {
    n: '05',
    mark: 'the entry ↔ the drawing',
    head: 'A hand answers it, and the name on the wall belongs to the hand.',
    line: 'A drawing can answer an entry — a crisis, a solution, an action, a story — and then the two point at each other. The name printed belongs to the person who made the drawing, never to whoever happened to send it in, and nothing is hung until a keeper has seen it.',
    to: '/ClimateCartoons',
    door: 'The wall',
  },
  {
    n: '06',
    mark: 'amount · fee · receipt_ref',
    head: 'The money is printed beside the work, in the same place.',
    line: 'Every payment shows what arrived, what the processor took on the way, what it bought and the receipt that proves it. A share set aside for a hand that cannot be paid yet stays on the page marked owed — it is never quietly moved to somebody else, and it is never deleted.',
    to: '/ClimateLedger',
    door: 'The ledger',
  },
  {
    n: '07',
    mark: 'no account · nothing to trust',
    head: 'The reader checks all of it without an account and without trusting us.',
    line: 'The method, the mathematics of what is counted, the open API and the code itself are all openable. That last one is the only real proof of open: if you do not believe the builder, you can take the thing and stand it up somewhere else.',
    to: '/ClimateForReview',
    door: 'For a reader checking us',
  },
];

// ── ONE COUNT ON THE SHEET, NOT TWO ──────────────────────────────────────────
// The chapters are numbered 01 to 11, and the spine was numbered 01 to 07 in the same
// numerals — so "04" meant the door band in one place and the sealed link in another, and a
// reader flicking back to "04" landed somewhere else. Two counts running against each other
// on one sheet is exactly what makes a document read like a swing instead of an argument.
// The chapters keep the arabic count; the links are links, so they are numbered in small
// roman — a chain of parts, not a second table of contents.
const ROMAN = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x'];

export default function WorkChain() {
  return (
    <section className="work-band work-band--chain">
      <p className="work-band-head"><span>∴</span>The spine: how the seven links hold</p>
      <p className="work-band-note">
        Everything above and below this line is a part. This is the joins — the order a single
        fact travels through the record, from the body that published it to the stranger who
        decides whether to believe it. Take one link out and the rest is worth nothing.
      </p>

      <ol className="work-chain">
        {LINKS.map((link, i) => (
          <li key={link.to}>
            <div className="work-chain-node" aria-hidden="true">{ROMAN[i]}</div>
            <div className="work-chain-body">
              <p className="work-chain-mark">{link.mark}</p>
              <b>{link.head}</b>
              <em>{link.line}</em>
              <Link to={link.to}>
                {link.door}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}