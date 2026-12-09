import React from 'react';
import ClimateRecordShell from '@/components/climate/ClimateRecordShell';
import ShareCardButton from '@/components/climate/ShareCardButton';
import { buildGuideShareCard } from '@/components/climate/shareCardImage';
import AskTheRecord from '@/components/climate/AskTheRecord';
import { recordAddress } from '@/components/climate/recordAddress';
import WitnessLetter from '@/components/climate/witness/WitnessLetter';
import WitnessRule from '@/components/climate/witness/WitnessRule';
import WitnessJobs from '@/components/climate/witness/WitnessJobs';
import WitnessKeep from '@/components/climate/witness/WitnessKeep';
import WitnessWayIn from '@/components/climate/witness/WitnessWayIn';
import '@/components/climate/witness/witness-page.css';

// ── THE PAGE JANINE SENDS A VOLUNTEER ───────────────────────────────────────────
// Brian, 5 December: "none of these ya wee dick need our coolasfuck souls and voice."
//
// He was right, and the fault was structural rather than cosmetic: the page was built out
// of the shapes a volunteering leaflet is built out of — a grid of cards, a solid panel, a
// checklist with ticks — and no amount of colour on those shapes makes them this record's.
// The record has one voice and one hand, and both were missing from the page that asks a
// stranger for an hour of their life.
//
// So it is a letter now. One line big enough to stop you, prose at reading size, hairlines
// instead of boxes, numerals standing in the margin, and the one rule of the whole place
// printed as the biggest thing on the page. Nothing has been dropped that a person needs
// to decide: what the work is, what they keep, what we will not do, the honest part about
// how boring it usually is, and the way in — which is one line to a custodian and nothing
// else. Zero ego: the page never once says the word "join".
const STATEMENT =
  'You take one entry. You open the thing it points at. You write down what you actually found — including when what you found is nothing.';

export default function ClimateFellows() {
  return (
    <ClimateRecordShell
      painted
      eyebrow="An hour, and then you owe us nothing"
      marker="Checker · check a source · sign a note"
      title="Become a checker"
      statement={STATEMENT}
      returnTo="/TogetherChangeClimate"
      returnLabel="Back to the record"
      footer="Together we can change the course of climate change. Built in honour of Janine M. H. Selendy and Horizon International — and released to the world, the planet, all of us."
    >
      <div className="witness-page">
        <WitnessLetter />
        <WitnessRule />

        {/* ── ASK IT, BEFORE COMMITTING AN HOUR ──────────────────────────────────
            Somebody deciding whether to volunteer has four questions and no wish to email a
            stranger to ask them. This answers from the manual, in their tongue, typed or
            spoken, and refuses to guess — which is the same promise the checking itself makes. */}
        <AskTheRecord
          suggestions={[
            'What does a checker actually do?',
            'How much time does this really take?',
            'Will my name be on what I write?',
          ]}
        />

        <WitnessJobs />
        <WitnessKeep />

        {/* ── THE HONEST PART ── */}
        <section className="witness-honest">
          <p className="witness-honest-lead">
            Most of it is boring. Most entries are broadly right and nobody will read your
            note on them. The interesting ones are rare — which is exactly why finding one is
            worth the afternoon.
          </p>
          <p className="witness-honest-roles">
            Three words, and you only ever meet two of them here. A <strong>checker</strong>{' '}
            opens a source and signs a note about what it says; they are not claiming to have
            seen the event. A <strong>custodian</strong> signs entries onto the record and
            handles corrections. A <strong>host</strong> is the institution that pays to keep
            it online, and has no say in what stands on it. There is nothing else to join.
          </p>
        </section>

        <WitnessWayIn />

        {/* ── PASS IT ON ── */}
        <section className="witness-share">
          <p className="witness-eyebrow">Share</p>
          <p className="witness-share-line">
            Know somebody with an hour — a researcher, a student, somebody who reads the
            footnote before the sentence? Send them this page as a card. It carries its own
            address, so they land here rather than on a screenshot.
          </p>
          <ShareCardButton
            entry={FELLOWS_CARD}
            link={recordAddress('/witness')}
            description={FELLOWS_CARD.body}
            instant
            build={buildGuideShareCard}
            label="Send this page as a card"
            includeMessage
            windowTitle="Send this page"
          />
        </section>
      </div>
    </ClimateRecordShell>
  );
}

// ── THE PAGE AS A CARD ─────────────────────────────────────────────────────────
// So it can be handed on without anybody writing an email. It carries the page's own
// words rather than a paraphrase, and its own address — the rule every card on this
// record keeps, because a page that travels as a screenshot arrives with its link cut
// off and nothing to open.
const FELLOWS_CARD = {
  badge: 'BECOME A CHECKER',
  marker: 'Checker · check a source · sign a note',
  title: 'Become a checker',
  body: STATEMENT,
  inside: [
    'Check three entries already waiting',
    'Bring one thing that deserves to be here',
    'Find one entry you think is wrong',
  ],
  closing: 'An hour is the real commitment. Nobody is counting it, and nobody will ask you for it.',
  url_path: '/witness',
};