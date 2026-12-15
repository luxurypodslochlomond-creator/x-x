import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import RoadrunnerBadge from '@/components/roadrunner/RoadrunnerBadge';
import RoadrunnerWordmark from '@/components/roadrunner/RoadrunnerWordmark';
import RoadrunnerNightRoad from '@/components/roadrunner/RoadrunnerNightRoad';
import RoadrunnerShare from '@/components/roadrunner/RoadrunnerShare';
import FrontLights from '@/components/roadrunner/FrontLights';
import PinstripeRule from '@/components/roadrunner/PinstripeRule';
import { BookMark, PaperMark, LoadMark, ShareMark } from '@/components/roadrunner/RoadrunnerMarks';
import useNarrow from '@/components/roadrunner/useNarrow';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import '@/components/roadrunner/roadrunner-front.css';

// ── THE FRONT OF THE YARD ─────────────────────────────────────────────────────
// A card gets sent to a man on WhatsApp, he taps it, and he lands here. Before this
// page existed, that tap landed on the book itself — which is behind the haulier's own
// door, so a stranger met "Admins only" and a customer met nothing at all. A card that
// opens onto a locked door is worse than no card.
//
// So this is the front of the yard rather than the inside of the cab: the sign is lit,
// the three words are the three things the book is, and there is one way in. It is not
// a landing page — there is no picture of a smiling driver, no pricing table, no form.
//
// ── AND IT IS BUILT, NOT LAID OUT ─────────────────────────────────────────────
// The last pass was road signs on a dark ground: correct, and flat. Correct is what a
// dashboard is. A man who spends his own money on a cab is not buying clean — he is
// buying chrome that catches the forecourt lights, a pinstripe pulled by hand, a row
// of marker lamps that chase, and a plate with rivets in the corners that says
// something about the thing it is bolted to. So the page is built the same way: a
// chrome bezel round the sign, a double pinstripe inside it, a lamp rail across the
// top and again under the name, three plates instead of three rows, and a green route
// plate with a light running across it for the way in. Nothing here is a rounded card
// with a shadow, and nothing moves that a thumb is not already looking at.
export default function RoadrunnerFront() {
  const narrow = useNarrow(760);
  const { t } = useRoadrunnerLanguage();
  const [shareOpen, setShareOpen] = useState(false);

  // ── THE THREE WORDS GO SOMEWHERE ────────────────────────────────────────────
  // Each one opens the part of the book it names — the work, the drawer of papers,
  // and the money that the work adds up to.
  const destinations = [
    { word: 'the book', Mark: BookMark, to: '/AdminRoadrunnerInvoices' },
    { word: 'the papers', Mark: PaperMark, to: '/RoadrunnerArchive' },
    { word: 'the money', Mark: LoadMark, to: '/AdminRoadrunnerInvoices' },
  ];

  return (
    <div className="rrf" style={{ color: RR.bone }}>
      <div
        className="rrf-inner"
        style={{ maxWidth: 720, margin: '0 auto', padding: narrow ? '14px 12px 0' : '26px 18px 0' }}
      >
        {/* ── THE MARKER LIGHTS ──
            The first thing you see on a motorway at night is a line of lamps coming at
            you. It is the cheapest way to say "you are on a road", and a row that chases
            is the cheapest way to say somebody built this. */}
        <FrontLights count={narrow ? 9 : 13} />

        {/* ── THE SIGN ──
            A black plate in a chrome bezel with a double pinstripe inside it and rivets
            in the corners: the shape of a maker's plate bolted to a cab door, not a panel
            floating on a page. Centred, because this is a sign over a gate and signs are
            read from the middle out. */}
        <section className="rrf-sign" style={{ marginTop: narrow ? 12 : 18 }}>
          <div className="rrf-sign-glare" aria-hidden="true" />

          <div
            style={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: narrow ? 10 : 14,
              padding: narrow ? '18px 14px 12px' : '26px 20px 16px',
            }}
          >
            <div className="rrf-mark">
              <RoadrunnerBadge size={narrow ? 104 : 124} />
            </div>
            <div className="rrf-mark">
              <RoadrunnerWordmark size={narrow ? 27 : 38} />
            </div>
            <div
              style={{
                fontFamily: mono,
                fontSize: narrow ? 9.5 : 11,
                letterSpacing: '0.26em',
                textTransform: 'uppercase',
                color: RR.amberDim,
                textAlign: 'center',
              }}
            >
              {t('every load priced · out as a pdf')}
            </div>
          </div>

          <PinstripeRule opacity={0.6} />

          {/* the second rail, smaller — the lights under the name on a cab door */}
          <div style={{ padding: '0 10px 10px' }}>
            <FrontLights count={narrow ? 7 : 11} small />
          </div>
        </section>

        {/* ── THE BOARD ──
            Three plates, one under the other, each with a lit keyline down the edge and
            its mark in a lamp housing. No descriptions underneath, because a sign that
            explains itself is not a sign. */}
        <nav className="rrf-board" style={{ marginTop: narrow ? 14 : 22 }} aria-label={t('the book, the papers and the money')}>
          {destinations.map(({ word, Mark, to }) => (
            <Link key={word} to={to} className="rrf-door">
              <span
                style={{
                  fontFamily: condensed,
                  fontSize: narrow ? 24 : 29,
                  fontWeight: 800,
                  letterSpacing: '0.09em',
                  textTransform: 'uppercase',
                  lineHeight: 1,
                  color: RR.bone,
                }}
              >
                {t(word)}
              </span>
              <span className="rrf-door-mark">
                <Mark size={narrow ? 18 : 21} tone={RR.amber} />
              </span>
            </Link>
          ))}
        </nav>

        {/* ── THE WAY IN ──
            One lit plate. The green of a primary route, which is the colour a driver
            already reads as "this way", in the same chrome bezel as the sign, with a
            light running across it. Nothing else on the page is lit this hard. */}
        <div style={{ marginTop: narrow ? 16 : 24 }}>
          <Link to="/AdminRoadrunnerInvoices" className="rrf-gate">
            <span className="rrf-gate-face" style={{ padding: narrow ? '16px 12px' : '19px 14px' }}>
              <span
                style={{
                  position: 'relative',
                  zIndex: 1,
                  fontFamily: condensed,
                  fontWeight: 800,
                  fontSize: narrow ? 13 : 14,
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  color: RR.signWhite,
                }}
              >
                {t('open the book')}
              </span>
            </span>
          </Link>

          <Link to="/RoadrunnerTerms" className="rrf-gate">
            <span className="rrf-gate-face rrf-gate-face--dark" style={{ padding: '13px 12px' }}>
              <span
                style={{
                  position: 'relative',
                  zIndex: 1,
                  fontFamily: condensed,
                  fontWeight: 800,
                  fontSize: narrow ? 11 : 12,
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: RR.dim,
                }}
              >
                {t('the conditions')}
              </span>
            </span>
          </Link>
        </div>

        {/* The book is one haulier's own, and saying so is the honest thing rather than
            a fault to be hidden: a man tapping a card is being shown somebody's book,
            not invited into a shop. */}
        <p
          style={{
            fontFamily: mono,
            fontSize: 9.5,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: RR.faint,
            margin: '14px 0 0',
            lineHeight: 1.8,
          }}
        >
          {t('private to the haulier whose book it is')}
        </p>

        {/* ── PASS IT ON ──
            The card is drawn on the phone and handed to the share sheet as a picture, so
            it arrives in a message whole: no link to unfurl, no preview for a chat app to
            refuse, and the address printed on the picture itself. It is the gesture a
            haulier already makes at a counter — show the man next to you. */}
        <button
          type="button"
          onClick={() => setShareOpen(true)}
          className="rrf-send"
          style={{
            marginTop: 10,
            padding: narrow ? '14px 12px' : '16px 14px',
            fontFamily: condensed,
            fontWeight: 800,
            fontSize: narrow ? 12 : 13,
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            lineHeight: 1,
          }}
        >
          <ShareMark size={15} tone={RR.neon} />
          {t('send the card')}
        </button>
      </div>

      {/* ── THE ROAD ──
          The page ends where the sign is: on tarmac running away under the lights. It
          bleeds to both edges so there is no card, no panel, no box — just the road. */}
      <div
        aria-hidden="true"
        style={{
          position: 'relative',
          height: narrow ? 116 : 230,
          marginTop: narrow ? 16 : 34,
          overflow: 'hidden',
        }}
      >
        <RoadrunnerNightRoad />
      </div>

      {/* The card itself, drawn on the device — the same one the book sends. */}
      <RoadrunnerShare open={shareOpen} onClose={() => setShareOpen(false)} />
    </div>
  );
}