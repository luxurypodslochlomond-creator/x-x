import React from 'react';
import { Link } from 'react-router-dom';
import CopyLine from '@/components/climate/CopyLine';
import { recordAddress } from '@/components/climate/recordAddress';

// ── THE CARD ──────────────────────────────────────────────────────────────────
// Brian, 7 December, straight off the call: "is video right word… what is it now, can we
// pair it like record pairing". The record does not make teasers and it does not make a
// video. A video is watched once and gone; a card is held, screenshotted, printed, pasted
// into a message and passed on. The record has been making cards since the wall opened —
// one for a drawing, one for a hand, one for a host — and this is the same object at the
// size of the whole thing: one sheet, four doors, nothing asking to be believed.
//
// It is not the page for a reader deciding whether to trust us. That is /check, and it
// stays prose because that reader is testing us. This is for the person who has never
// heard of any of it and has thirty seconds: what it is, where the three doors are, and
// the one thing no other record of the climate can say — every entry is fingerprinted and
// the check runs in their own browser.

const reading = { fontFamily: 'var(--font-reading)' };
const mono = { fontFamily: 'var(--font-mono, ui-monospace, monospace)' };

const DOORS = [
  {
    number: '01',
    title: 'The entries',
    line: 'Crises, solutions and actions, each one dated, sourced and signed.',
    to: '/TogetherChangeClimate',
  },
  {
    number: '02',
    title: 'The wire',
    line: 'What the world reported, and what another place can copy from it.',
    to: '/ClimateWire',
  },
  {
    number: '03',
    title: 'The wall',
    line: 'What people drew about it, and one line from each of them.',
    to: '/ClimateCartoons',
  },
];

export default function RecordCard() {
  return (
    <div className="min-h-screen bg-record-paper text-record-ink">
      <div className="max-w-2xl mx-auto px-5 sm:px-8 py-12 sm:py-16">

        <div className="flex items-baseline justify-between mb-10">
          <p className="uppercase text-[#6b6258]" style={{ ...mono, fontSize: '10px', letterSpacing: '0.3em' }}>
            The record
          </p>
          <Link to="/XEqualsX" className="font-black text-record-red" style={{ ...mono, fontSize: '13px', letterSpacing: '0.2em' }}>
            x = x
          </Link>
        </div>

        <h1 style={{ ...reading, fontSize: 'clamp(29px, 8vw, 46px)', lineHeight: 1.12, fontWeight: 600 }}>
          What changed in the climate, who says so, and the link that proves it.
        </h1>

        <p className="mt-6" style={{ ...reading, fontSize: '17px', lineHeight: 1.7, color: '#2b2622' }}>
          A public record of the climate. Nothing on it is ranked, nothing is sold, and nothing goes on
          without a source. Every entry is fingerprinted, and the fingerprint is checked in your own
          browser — so nothing can be quietly edited, not even by us.
        </p>

        <div className="mt-10 border-t-2 border-record-ink">
          {DOORS.map((door) => (
            <Link
              key={door.number}
              to={door.to}
              className="group flex items-start gap-4 py-4 border-b border-record-ink/15 hover:bg-record-ink/[0.035] focus-visible:outline focus-visible:outline-2 focus-visible:outline-record-red"
            >
              <span className="flex-shrink-0 mt-1" style={{ ...mono, fontSize: '11px', letterSpacing: '0.16em', color: '#b3261e' }}>
                {door.number}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block group-hover:text-record-red" style={{ ...reading, fontSize: '20px', fontWeight: 600, lineHeight: 1.3 }}>
                  {door.title}
                </span>
                <span className="block mt-1" style={{ ...reading, fontSize: '15.5px', lineHeight: 1.6, color: '#2b2622' }}>
                  {door.line}
                </span>
              </span>
              <span className="flex-shrink-0 mt-1 text-[#8a8375] group-hover:text-record-red" style={{ ...mono, fontSize: '13px' }}>
                →
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-8">
          <p style={{ ...reading, fontSize: '16px', lineHeight: 1.7, color: '#2b2622' }}>
            If you would rather test it than read it:{' '}
            <Link to="/ClimateSeals" className="font-semibold border-b-2 border-record-red">
              the seal
            </Link>{' '}
            recomputes every fingerprint in front of you, and{' '}
            <Link to="/check" className="font-semibold border-b-2 border-record-red">
              the check
            </Link>{' '}
            names what the record does not claim, and what is still unfinished.
          </p>
        </div>

        <div className="mt-10 pt-5 border-t-2 border-record-ink flex flex-wrap items-center justify-between gap-3">
          <p className="font-black" style={{ ...mono, fontSize: '13px', letterSpacing: '0.06em' }}>
            uf51.love/card
          </p>
          <CopyLine text={recordAddress('/card')} label="Copy the address" />
        </div>

        <p className="mt-6" style={{ ...mono, fontSize: '10.5px', lineHeight: 1.7, letterSpacing: '0.04em', color: '#6b6258' }}>
          Every line above opens the thing it names. Nothing here asks to be taken on trust.
        </p>
      </div>
    </div>
  );
}