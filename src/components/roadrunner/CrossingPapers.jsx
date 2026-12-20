import React from 'react';
import { Link } from 'react-router-dom';
import { RR } from './roadrunnerBrand';
import { condensed, mono } from './roadrunnerUi';
import useNarrow from './useNarrow';

// ── OVER THE WATER ────────────────────────────────────────────────────────────
// Brian, 20 December: "they cross border euroooer all the time as well bro from UK must be
// ways to make life easier zero friction zero barriers all legal... and what drivers need
// to document for stuff bro nothing missed".
//
// He is right that this was the hole in the drawer. The room held a man's own papers and
// said nothing about the set that a border actually asks for, which is a different list
// and a longer one. So this is that list, in the order a driver meets it: the load, the
// wagon, the man, and the habits that stop a morning being lost at a barrier.
//
// Two rules hold this plate honest, and both matter more than the list does.
//
// The first: it is not a legal opinion and it does not pretend to be. Rules move — a
// declaration portal changes, a country starts asking for something it did not ask for
// last month — so the plate says what gets asked for and tells him, in the last line, to
// check the load's own papers with whoever does his customs. A list that claims to be
// complete is the one list that will let him down at a barrier.
//
// The second: nothing here is stored, sent or counted. It is a page of words. The papers
// he clips to a ticket are his own, held privately, and open only through a link made at
// the moment he asks for one — so a man reading this in a lay-by has not handed anybody
// his customer list.
const GROUPS = [
  {
    key: 'the load',
    line: 'What the goods are, and who is answerable for them.',
    items: [
      ['CMR consignment note', 'Three copies, signed at collection and signed again at delivery. The border asks for it, and so does the customer when the invoice lands.'],
      ['Customs declaration and its MRN', 'The movement reference number the declaration gives you. It is what the port system reads, so it has to exist before you reach the barrier and not after.'],
      ['T1 or transit document', 'When the goods move under transit — common when the load is going past the first country into a second one.'],
      ['The port reference', 'The goods movement reference the ferry or the tunnel wants before it lets a wagon on. No reference, no sailing.'],
      ['EORI numbers, both ends', 'One for the exporter and one for the importer. Without a pair of them nothing moves, and it is the commonest reason a wagon is turned round at the gate.'],
      ['Commercial invoice and packing list', 'What the goods are, how many, and what they are worth. The customs value comes off this and not off a guess.'],
      ['Whatever the goods themselves need', 'An export licence, a health or plant certificate, a CITES permit, an ADR instruction in writing for dangerous goods. This is the line that catches people out, because it belongs to the load and not to the wagon.'],
    ],
  },
  {
    key: 'the wagon',
    line: 'What the vehicle has to be able to prove about itself.',
    items: [
      ['UK Licence for the Community', 'The hire-and-reward licence that replaced the old Community Authorisation. A certified copy travels in the cab, not in the office.'],
      ['Registration document', 'The V5C, or a certified copy of it.'],
      ['Insurance, and a green card where it is asked for', 'Most of the EU no longer wants a green card. Some countries still do, and Turkey is one of them.'],
      ['Test certificate', 'The annual roadworthiness test, current, on the wagon and on the trailer.'],
      ['Tolls, vignettes and the levy', 'The countries that charge by distance, the ones that charge by time, and the HGV levy at home. A wagon held at a toll because a box was not bought is a lost day.'],
      ['Booking reference', 'Ferry or shuttle. Small thing, and it is the first thing asked for at the check-in booth.'],
    ],
  },
  {
    key: 'the man',
    line: 'What the driver has to be able to show, and what has to be declared about him.',
    items: [
      ['Licence and Driver CPC card', 'Both, in date, on the person.'],
      ['Tachograph card, and the day’s printouts', 'Including the manual entries for the crossing, which is the part most often missing.'],
      ['Posting declaration', 'For cabotage and combined transport inside the EU, declared on the EU portal before the work is done. Get it before you sail; it cannot be done at the barrier.'],
      ['Attestation or minimum-wage declaration', 'Where the country asks for one — France, Germany, Austria and Italy all have their own. Which one applies depends on the work, not on the route.'],
      ['ADR vocational certificate', 'If the load is dangerous goods, it is the driver’s own document and not the wagon’s.'],
      ['Passport', 'Still the only thing that gets a man through passport control.'],
    ],
  },
];

// ── TAKING THE FRICTION OUT, WITHOUT TAKING A LIBERTY ─────────────────────────
// Every line here is a legal habit, not a shortcut. Nothing on it bends a rule; each one
// simply moves work to the side of the crossing where there is time to do it.
const FRICTION = [
  'Get the MRN and the port reference in the yard, not at the barrier. Everything that can be done standing still should be done standing still.',
  'One folder, in the same order every time. A missing paper is then obvious in ten seconds instead of at a check-in booth in the rain.',
  'Photograph every paper the moment it is handed over. The picture is what settles a question at a barrier, weeks later, when the original has gone to the customer.',
  'Ask who is doing the declaration on the far side before you collect, not when you are an hour from the port.',
  'Keep the tachograph printout for the day you crossed with the ticket. It is the paper nobody thinks of and everybody asks for.',
];

export default function CrossingPapers() {
  const narrow = useNarrow(760);

  return (
    <section
      aria-labelledby="rr-crossing"
      style={{
        margin: narrow ? '20px 0 22px' : '26px 0 30px',
        border: `1px solid ${RR.hair}`,
        borderTop: `3px solid ${RR.birdEmber}`,
        borderRadius: 3,
        background: 'rgba(255,255,255,0.72)',
        padding: narrow ? '15px 15px 17px' : '21px 24px 24px',
      }}
    >
      <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: RR.birdEmber }}>
        over the water
      </div>
      <h2
        id="rr-crossing"
        style={{ margin: '7px 0 0', fontFamily: condensed, fontSize: narrow ? 19 : 23, fontWeight: 800, letterSpacing: '0.01em', lineHeight: 1.2, color: RR.ink }}
      >
        What a border asks for, and how to arrive with it already answered
      </h2>
      <p style={{ margin: '9px 0 0', fontSize: narrow ? 14 : 14.5, lineHeight: 1.68, color: 'rgba(18,19,15,0.78)', maxWidth: '62ch' }}>
        The set is longer than the job, and it is not the same set twice. Below is what gets asked for on a
        UK wagon going over, grouped by who is asking — the load, the wagon, the man — so a missing paper shows
        itself before you are standing at a barrier.
      </p>

      <div style={{ display: 'grid', gap: narrow ? 20 : 24, marginTop: narrow ? 18 : 22 }}>
        {GROUPS.map((group) => (
          <div key={group.key}>
            <div style={{ fontFamily: condensed, fontSize: 13, fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.ink }}>
              {group.key}
            </div>
            <div style={{ fontFamily: mono, fontSize: 11.5, lineHeight: 1.5, color: RR.muted, marginTop: 3 }}>
              {group.line}
            </div>
            <dl style={{ margin: '10px 0 0', display: 'grid', gap: 10 }}>
              {group.items.map(([name, why]) => (
                <div key={name} style={{ borderInlineStart: '2px solid rgba(226,96,42,0.4)', paddingInlineStart: 11 }}>
                  <dt style={{ fontFamily: condensed, fontSize: 14.5, fontWeight: 800, letterSpacing: '0.02em', color: RR.ink, lineHeight: 1.35 }}>
                    {name}
                  </dt>
                  <dd style={{ margin: '2px 0 0', fontSize: 13.5, lineHeight: 1.62, color: 'rgba(18,19,15,0.74)' }}>
                    {why}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      {/* The habits, not the shortcuts. */}
      <div style={{ marginTop: narrow ? 22 : 26, paddingTop: 16, borderTop: '1px solid rgba(107,98,88,0.22)' }}>
        <div style={{ fontFamily: condensed, fontSize: 13, fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.ink }}>
          less friction, no liberty taken
        </div>
        <ul style={{ margin: '10px 0 0', padding: 0, listStyle: 'none', display: 'grid', gap: 9 }}>
          {FRICTION.map((line) => (
            <li key={line} style={{ display: 'flex', gap: 9, fontSize: 13.5, lineHeight: 1.62, color: 'rgba(18,19,15,0.8)' }}>
              <span aria-hidden="true" style={{ color: RR.birdEmber, fontWeight: 800 }}>—</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Two doors, because the last two questions a man has about a border are what
          another driver knows and what he would tell the people who build the software. */}
      <div style={{ marginTop: 18, display: 'flex', flexWrap: 'wrap', gap: narrow ? 10 : 16 }}>
        <Link to="/roadrunner" style={{ fontFamily: condensed, fontSize: 12, fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', color: RR.birdEmber, textDecoration: 'underline', textUnderlineOffset: 3 }}>
          the hand that goes up
        </Link>
        <Link to="/roadrunner/what-it-costs" style={{ fontFamily: condensed, fontSize: 12, fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', color: RR.birdEmber, textDecoration: 'underline', textUnderlineOffset: 3 }}>
          tell the book what wastes a morning
        </Link>
      </div>

      {/* ── THE HONEST FOOT ─────────────────────────────────────────────────────
          This is the line that keeps the plate from being a promise it cannot keep. It
          says out loud that the rules move, that the list is what is asked for and not
          what is required of him in law, and that the person to settle it is the one who
          files his declarations. */}
      <p style={{ margin: '15px 0 0', paddingTop: 13, borderTop: '1px solid rgba(107,98,88,0.22)', fontSize: 12.5, lineHeight: 1.62, color: RR.muted }}>
        This is what gets asked for, not legal advice, and the rules do move. Settle the set for your own
        load with whoever files your declarations before you sail. Nothing on this page is stored or sent:
        the papers you clip to a ticket stay in private storage and open only through a link made when you ask.
      </p>
    </section>
  );
}