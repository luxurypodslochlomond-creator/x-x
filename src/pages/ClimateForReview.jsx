import React from 'react';
import { Link } from 'react-router-dom';
import RecordInNumbers from '@/components/climate/RecordInNumbers';
import RecordFaults from '@/components/climate/RecordFaults';

// ── FOR A READER WHO IS CHECKING US ──────────────────────────────────────────
// Written for the one reader the record has never had a page for: somebody whose job is to
// decide whether to believe it. A research panel, a funder, a fellow, a journalist doing a
// first pass. They arrive with the same six questions every time — what is this, who keeps
// it, what does an entry carry, what does it NOT claim, how do I check it without trusting
// anybody, and what is unfinished — and the record answered them in six different rooms.
//
// So this is one room, in their order, with nothing added to flatter it. The unfinished
// section is the point rather than the apology: a record that will not name its own gaps is
// asking to be taken on faith, and being taken on faith is the one thing this was built to
// avoid. Every claim below is checkable at the door it names, and a reader who wants the long
// version can walk from here into any of them.

const reading = { fontFamily: 'var(--font-reading)' };
const mono = { fontFamily: 'var(--font-mono, ui-monospace, monospace)' };

const SECTIONS = [
  {
    number: '01',
    title: 'What this is',
    body: [
      'A public record of the climate. Solutions, crises and actions, each one dated, sourced and signed, in the words of whoever put it there. Nothing is ranked, nothing is sold, and nothing goes on it on a machine’s word alone.',
      'It is not a research publication, not a news service and not a campaign. It is a record: a place where a claim about the climate can be kept with the thing that backs it, and corrected in the open when it turns out to be wrong.',
    ],
  },
  {
    number: '02',
    title: 'Who keeps it',
    body: [
      'UF51 CIC, a community interest company in Scotland. The record is kept by named custodians rather than by an algorithm: people whose names stand on the roll, who check what is sent in, and who say yes or not yet to every entry that goes up.',
      'Every decision to hold something back is written down with the reason, so the next custodian finds a decision rather than a gap. The reason a person gave is kept even when it is later overturned.',
      'Three words are used, and only three. A custodian signs an entry onto the record and is named on it, so a reader always has a person to hold to the claim. A checker reads the source behind an entry and signs a note saying what it actually says — the link, not the event. A host is the institution that carries the cost of keeping the record online, and has no say in what stands on it.',
      'Checking and signing are deliberately kept apart: the person who vouches for an entry is never the only person who has read its source. A checker holds no veto and casts no vote. Their note is published beside the entry, and it is the note that makes the entry arguable.',
    ],
    link: { to: '/ClimateFellows', label: 'What a checker does, and how one is invited' },
  },
  {
    number: '03',
    title: 'What an entry carries',
    body: [
      'A date. A source, named and linked. Which of the record’s doors it belongs behind — a crisis, a solution, an action. And, where it has been changed, the correction, printed with the date it was made rather than quietly overwritten.',
      'An entry with no source is not admitted. That is the whole of the editorial rule, and it is enforced by a person rather than by a score.',
      'The last part is the name of the person who signed it onto the record, and it is the one part not yet filled in on every entry. Where a name is missing the entry says so in plain words rather than showing a blank, because a reader who finds an unsigned entry should learn that from the record and not from a hunch.',
    ],
  },
  {
    number: '04',
    title: 'What it does not claim',
    body: [
      'It does not claim to be peer-reviewed, and it is not a substitute for the science it cites. Where an entry rests on a paper, the paper is the authority and the entry is the pointer to it.',
      'It does not claim to be complete. It is a record of what has been sent in and checked, and the absence of something here is not evidence that it does not exist.',
      'It does not claim to be neutral. It has a point of view — that a public record of the climate, kept in the open and correctable by anyone, is worth having — and it says so rather than dressing it as objectivity.',
      'It does not claim that everything on it is settled. Where the record is unsure, it says so on the entry.',
    ],
  },
  {
    number: '05',
    title: 'How to check it without trusting us',
    body: [
      'Every entry is fingerprinted, and the check runs in the reader’s own browser rather than on our server. You do not have to believe the record, the custodian or the person who built the site: you can take the fingerprint of what you are reading and compare it with the fingerprint that was published.',
      'This is the one part of the record that is designed to be used against it. If the two disagree, the record is wrong and you have proved it without asking anybody’s permission.',
    ],
    link: { to: '/ClimateSeals', label: 'Open the seals and run the check' },
  },
  {
    number: '06',
    title: 'What is unfinished',
    body: [
      'The map is slow on a poor connection, and is being rebuilt for phones rather than desks.',
      'The sound is thin: tracks are held as drafts until the people who made them have said yes to how they are shown.',
      'Translation is uneven. Major languages read well; several minority tongues still fall back to English, and the record says so on the page rather than pretending otherwise.',
      'The correction log is young. It is honest and it is public, but it has not yet been tested by years of use.',
      'The custodians are few. A record that rests on two or three pairs of eyes is a record that can be improved by adding more, and that is the next thing being built.',
      'Signing is the largest gap. Every entry carries its source, but a person’s name has not yet been put to each one, and until it has, an entry says so on its face. It is the next thing being done rather than a thing being hidden.',
    ],
  },
  {
    number: '07',
    title: 'Who pays, and what money does here',
    body: [
      'Nothing on the record is sold. There is no advertising, no ranking to buy and no place on it that money can secure.',
      'Where money has come in — a commission for a drawing, a gift, a grant — it is printed in the open with the amount, the fee taken on the way and what it bought. A cost that is not shown is a cut, so it is shown.',
    ],
    link: { to: '/ClimateLedger', label: 'Read the ledger' },
  },
  {
    number: '08',
    title: 'If something here is wrong',
    body: [
      'Say so. Corrections are made in the open, with the date and the reason, and the original stays visible underneath. A record that silently edits itself is not a record.',
    ],
    link: { to: '/ClimateMethod', label: 'How an entry is checked, held back and corrected' },
  },
];

export default function ClimateForReview() {
  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
      <p
        className="uppercase mb-3"
        style={{ ...mono, fontSize: '10px', letterSpacing: '0.28em', color: '#6b6258' }}
      >
        For a reader who is checking us
      </p>

      <h1
        className="mb-4"
        style={{ ...reading, fontSize: 'clamp(26px, 6vw, 40px)', lineHeight: 1.15, color: '#1a1612', fontWeight: 600 }}
      >
        What this is, what it does not claim, and how to check it without trusting anybody here
      </h1>

      <p className="mb-8" style={{ ...reading, fontSize: '17px', lineHeight: 1.7, color: '#2b2622' }}>
        The same questions are asked of this record by everybody whose job is to decide whether to believe it.
        They are answered here in one place, in order, and every answer opens the room where the
        evidence for it lives.
      </p>

      <RecordInNumbers />

      {/* The count of what is there, and then the count of what is not. A reader deciding
          whether to believe this needs both on the same screen: a record that only prints its
          strengths is a brochure with a footnote. */}
      <RecordFaults />

      <div className="space-y-8">
        {SECTIONS.map((section) => (
          <section key={section.number} style={{ borderTop: '1px solid rgba(26,22,18,0.15)', paddingTop: '20px' }}>
            <div className="flex items-baseline gap-3 mb-2">
              <span style={{ ...mono, fontSize: '11px', letterSpacing: '0.16em', color: '#b3261e' }}>
                {section.number}
              </span>
              <h2 style={{ ...reading, fontSize: '20px', lineHeight: 1.3, color: '#1a1612', fontWeight: 600 }}>
                {section.title}
              </h2>
            </div>

            {section.body.map((line) => (
              <p key={line} className="mb-3" style={{ ...reading, fontSize: '16px', lineHeight: 1.75, color: '#2b2622' }}>
                {line}
              </p>
            ))}

            {section.link && (
              <Link
                to={section.link.to}
                className="inline-block mt-1"
                style={{
                  ...reading,
                  fontSize: '15px',
                  fontWeight: 600,
                  color: '#1a1612',
                  borderBottom: '2px solid #b3261e',
                  paddingBottom: '1px',
                }}
              >
                {section.link.label}
              </Link>
            )}
          </section>
        ))}
      </div>

      {/* ── WHAT WE WOULD ASK OF A READER LIKE YOU ──────────────────────────────
          The ask is deliberately not an endorsement. A university putting its name to a
          record it has not tested would be the least useful thing it could do, and the
          record would have no way to prove it deserved it. So what is asked for is the one
          thing that can be checked: read it, break it, and send it something from your own
          work that we can hold to the same standard. */}
      <section className="mt-10 pt-6" style={{ borderTop: '1px solid rgba(26,22,18,0.15)' }}>
        <p className="mb-3" style={{ ...mono, fontSize: '10px', letterSpacing: '0.24em', color: '#b3261e' }}>
          WHAT WE WOULD ASK OF YOU
        </p>
        <p className="mb-3" style={{ ...reading, fontSize: '17px', lineHeight: 1.7, color: '#1a1612' }}>
          Not an endorsement. An endorsement would be the least useful thing you could give a
          record you have not tested, and the one thing this record could not prove it had earned.
        </p>
        <p className="mb-3" style={{ ...reading, fontSize: '16px', lineHeight: 1.75, color: '#2b2622' }}>
          Take one entry end to end and follow it to its source. If the source does not support
          what the entry says, tell us — that is the only failure here that matters.
        </p>
        <p className="mb-3" style={{ ...reading, fontSize: '16px', lineHeight: 1.75, color: '#2b2622' }}>
          Run a seal in your own browser. It checks that what you are reading is what was saved.
          It does not check whether the claim is true, and the record would rather you knew that
          difference than trusted the mark.
        </p>
        <p className="mb-3" style={{ ...reading, fontSize: '16px', lineHeight: 1.75, color: '#2b2622' }}>
          If it holds up, the useful thing is to send it one entry from your own work — and one
          reader who will check it. A record grows by being argued with, not by being praised.
        </p>
        <Link
          to="/ClimateMethod"
          className="inline-block mt-1"
          style={{ ...reading, fontSize: '15px', fontWeight: 600, color: '#1a1612', borderBottom: '2px solid #b3261e', paddingBottom: '1px' }}
        >
          How an entry is checked, held back and corrected
        </Link>
      </section>

      <p
        className="mt-10 pt-6"
        style={{ ...reading, fontSize: '16px', lineHeight: 1.75, color: '#1a1612', borderTop: '1px solid rgba(26,22,18,0.15)' }}
      >
        Nothing on this page asks to be believed. Each line names the place where it can be tested.
      </p>
    </div>
  );
}