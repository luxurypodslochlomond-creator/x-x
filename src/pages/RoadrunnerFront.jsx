import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Share2 } from 'lucide-react';
import RoadrunnerBadge from '@/components/roadrunner/RoadrunnerBadge';
import RoadrunnerWordmark from '@/components/roadrunner/RoadrunnerWordmark';
import RoadrunnerNightRoad from '@/components/roadrunner/RoadrunnerNightRoad';
import RoadSign from '@/components/roadrunner/RoadSign';
import RoadrunnerShare from '@/components/roadrunner/RoadrunnerShare';
import { BookMark, PaperMark, LoadMark } from '@/components/roadrunner/RoadrunnerMarks';
import useNarrow from '@/components/roadrunner/useNarrow';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE FRONT OF THE YARD ─────────────────────────────────────────────────────
// A card gets sent to a man on WhatsApp, he taps it, and he lands here. Before this
// page existed, that tap landed on the book itself — which is behind the haulier's own
// door, so a stranger met "Admins only" and a customer met nothing at all. A card that
// opens onto a locked door is worse than no card.
//
// So this is the front of the yard rather than the inside of the cab: the sign is lit,
// the three words are the three things the book is, and there is one way in. It is not
// a landing page — there is no picture of a smiling driver, no pricing table, no form.
// It is what you would see walking up to a haulage yard at night: a name over a gate
// and a light on.
//
// ── WHY IT IS BUILT OUT OF SIGNS AND NOT CARDS ────────────────────────────────
// Every other product on the internet greets you with a rounded panel, a shadow and a
// button. A haulier reads road signs without being taught to, so the page is made of
// the same things: marker lights along the top, three destinations on a board, a green
// primary-route plate for the way in, and the road running away underneath.
export default function RoadrunnerFront() {
  const narrow = useNarrow(760);
  const { t } = useRoadrunnerLanguage();
  const [shareOpen, setShareOpen] = useState(false);

  // ── THE THREE WORDS GO SOMEWHERE ────────────────────────────────────────────
  // They were three rows of type with a mark on the end: a board that read like three
  // destinations and answered to nothing when a thumb landed on it. Each one now opens
  // the part of the book it names — the work, the drawer of papers, and the money that
  // the work adds up to.
  const destinations = [
    { word: 'the book', Mark: BookMark, to: '/AdminRoadrunnerInvoices' },
    { word: 'the papers', Mark: PaperMark, to: '/RoadrunnerArchive' },
    { word: 'the money', Mark: LoadMark, to: '/AdminRoadrunnerInvoices' },
  ];

  return (
    <div style={{ color: RR.bone }}>
      <div style={{ maxWidth: 720, margin: '0 auto', padding: narrow ? '16px 14px 0' : '30px 18px 0' }}>

        {/* ── THE MARKER LIGHTS ──
            The first thing you see on a motorway at night is a line of lamps coming at
            you. It is the cheapest way to say "you are on a road" and it costs nine dots. */}
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 2px' }} aria-hidden="true">
          {Array.from({ length: 9 }).map((_, i) => (
            <span
              key={i}
              style={{
                width: narrow ? 4 : 5,
                height: narrow ? 4 : 5,
                borderRadius: '50%',
                background: RR.neon,
                boxShadow: `0 0 12px ${RR.glow}, 0 0 26px ${RR.glowWide}`,
              }}
            />
          ))}
        </div>

        {/* ── THE LOCKUP ──
            Badge, drawn name, and the one line the whole product rests on. Centred,
            because this is a sign over a gate and signs are read from the middle out. */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: narrow ? 11 : 16,
            marginTop: narrow ? 16 : 34,
          }}
        >
          <RoadrunnerBadge size={narrow ? 104 : 124} />
          <RoadrunnerWordmark size={narrow ? 27 : 38} />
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
            {t('the book · the papers · the money')}
          </div>
        </div>

        {/* ── THE BOARD ──
            Three words, one under the other, with a rule between each: the three things
            a haulier's office actually is. No descriptions underneath them, because a
            sign that explains itself is not a sign. */}
        <div style={{ marginTop: narrow ? 20 : 40, borderTop: `1px solid ${RR.steel}` }}>
          {destinations.map(({ word, Mark, to }) => (
            <Link
              key={word}
              to={to}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                padding: narrow ? '12px 2px' : '18px 2px',
                borderBottom: `1px solid ${RR.steel}`,
                textDecoration: 'none',
                color: 'inherit',
                cursor: 'pointer',
              }}
            >
              <span
                style={{
                  fontFamily: condensed,
                  fontSize: narrow ? 25 : 30,
                  fontWeight: 800,
                  letterSpacing: '0.09em',
                  textTransform: 'uppercase',
                  lineHeight: 1,
                  color: RR.bone,
                }}
              >
                {t(word)}
              </span>
              <Mark size={narrow ? 19 : 22} tone={RR.amberDim} />
            </Link>
          ))}
        </div>

        {/* ── THE ONE LINE THAT IS NOT A SIGN ── */}
        <p
          style={{
            fontFamily: mono,
            fontSize: narrow ? 11.5 : 12.5,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: RR.dim,
            margin: narrow ? '14px 0 0' : '26px 0 0',
            lineHeight: 1.7,
          }}
        >
          {t('every load priced · out as a pdf')}
        </p>

        {/* ── THE WAY IN ──
            One lit plate. The green of a primary route, which is the colour a driver
            already reads as "this way", and nothing else on the page is lit. */}
        <div style={{ display: 'grid', gap: 9, marginTop: narrow ? 16 : 28 }}>
          <Link to="/AdminRoadrunnerInvoices" style={{ textDecoration: 'none', display: 'block' }}>
            <RoadSign
              tone="primary"
              lit
              size="md"
              style={{
                width: '100%',
                justifyContent: 'center',
                padding: narrow ? '15px 12px' : '17px 14px',
                fontSize: narrow ? 13 : 14,
                letterSpacing: '0.24em',
                borderRadius: 6,
              }}
            >
              {t('open the book')}
            </RoadSign>
          </Link>

          <Link to="/RoadrunnerTerms" style={{ textDecoration: 'none', display: 'block' }}>
            <RoadSign
              tone="dark"
              size="md"
              style={{ width: '100%', justifyContent: 'center', padding: '12px 12px', letterSpacing: '0.22em' }}
            >
              {t('the conditions')}
            </RoadSign>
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
            margin: '13px 0 0',
            lineHeight: 1.8,
          }}
        >
          {t('private to the haulier whose book it is')}
        </p>

        {/* ── PASS IT ON ──
            The card is drawn on the phone and handed to the share sheet as a picture, so it
            arrives in a message whole: no link to unfurl, no preview for a chat app to refuse,
            and the address printed on the picture itself for whoever screenshots it. It is the
            gesture a haulier already makes at a counter — show the man next to you.
            It is the third plate on the board rather than a little icon in a corner, because
            on a phone an icon in a corner is a thing you find by accident. */}
        <button
          type="button"
          onClick={() => setShareOpen(true)}
          style={{
            width: '100%',
            marginTop: 9,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 9,
            padding: narrow ? '13px 12px' : '15px 14px',
            background: 'rgba(255,176,32,0.06)',
            border: `2px solid ${RR.neon}`,
            borderRadius: 6,
            color: RR.neonCore,
            fontFamily: condensed,
            fontWeight: 800,
            fontSize: narrow ? 12 : 13,
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            lineHeight: 1,
            cursor: 'pointer',
            boxShadow: `0 0 24px ${RR.glowWide}, inset 0 0 12px rgba(255,176,32,0.10)`,
          }}
        >
          <Share2 size={15} color={RR.neon} />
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
          height: narrow ? 104 : 220,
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