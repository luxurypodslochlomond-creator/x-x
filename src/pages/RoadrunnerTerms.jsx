import React from 'react';
import { Link } from 'react-router-dom';
import RoadrunnerPageHead from '@/components/roadrunner/RoadrunnerPageHead';
import useNarrow from '@/components/roadrunner/useNarrow';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import {
  BookMark, LockMark, PaperMark, PencilMark, PercentMark,
  ArchiveMark, RoadMark, PlateMark, LoadMark, CrackMark,
  ClipMark, OfficeMark, GateMark, CameraMark,
} from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// One drawn mark per rule, in the order the rules are written below — a picture of the
// thing being said instead of a numeral counting off a list. A sign says what it means;
// a number only says where you are.
// Kept in step with the rules below: the mark for a line is the picture of what it says —
// a kept version is a drawer, a change is a pencil, a statement is a load on one sheet.
const MARKS = [BookMark, LockMark, PaperMark, PlateMark, ArchiveMark, PencilMark, LoadMark, PercentMark, ClipMark, CameraMark, RoadMark, OfficeMark, GateMark, CrackMark];

// The rules of the book, written the way we'd say them down the phone rather than
// the way a lawyer would bury them. Every line is something that actually matters
// when money and paperwork are involved — and nothing here is trying to catch
// anybody out, which is the only reason it can be this short.
const rules = [
  {
    // The head above now says what the book is, once, in the same words on every page —
    // so this rule stops repeating it and says the thing a man actually wants to know:
    // what it is not.
    title: 'What this is not',
    body: 'It is not a marketplace, it will not find you work, and it takes not one penny of what you earn.',
  },
  {
    title: 'Your figures are your own',
    body: 'Your rates, your customers, your money. That is your business — not ours, and not anybody else\'s. Only the admin account on this book can open it. Nobody is looking over your shoulder.',
  },
  {
    title: 'What you type is what prints',
    body: 'The ticket says exactly what you put in it, down to the penny, so have a look at the rate, the quantity and the customer\'s name before it goes. Then download the PDF and send it the way you have always sent things — email it, message it, print it and hand it over.',
  },
  {
    title: 'If you change a rate, say so',
    body: 'There is a box for it on every invoice, and what you write there prints on the ticket itself. Use it. A customer who finds a different number to the one they were quoted stops believing every other number on the page — and they are right to.',
  },
  {
    // The book keeps the version it replaced before every save, so this line is not a
    // promise about our intentions: it is a description of the drawer that already exists.
    title: 'Nothing you change is lost',
    body: 'Save a change to a ticket that is already on the book and the version you replaced is kept whole first — the same jobs, the same rates, the same VAT, the same total. The ticket you first sent can always be produced, and the change is stated as a figure: what it was, what it is now, and the difference in between. Nobody has to take your word for what it said.',
  },
  {
    title: 'Change it, or write a new one from it',
    body: 'Both are allowed, and both are honest. Edit in place and the customer gets one ticket with the change stated on it. Or carry those changes into a brand new ticket with its own number and leave the old one exactly as it stood, so the two can be read side by side.',
  },
  {
    title: 'One sheet per customer',
    body: 'Every ticket a customer has had, on one sheet, with what is out, what has landed and what is late. Put any two tickets beside each other, or print the lot as a statement, before you ring anybody about the money.',
  },
  {
    title: 'VAT is yours to get right',
    body: 'The book adds whatever percentage you give it. Whether that percentage is right for that job and that customer is your call. We would not pretend to know your trade better than you do.',
  },
  {
    title: 'The papers you attach stay private',
    body: 'PODs, CMRs, weighbridge tickets, delivery notes — they go into private storage. Not published, not indexed, not readable by anybody but the admin account on this book.',
  },
  {
    // The POD is the one paper this book handles that belongs to somebody else as much as to
    // the driver: it carries a customer's signature. So it is not merely private, it is not
    // collected at all — the photograph stays on the handset that took it, and the honest cost
    // of that is written into the same line rather than buried under it.
    title: 'The picture of the POD stays on your phone',
    body: 'Photograph a signed POD on the job sheet and it is kept on this handset, not sent to us. No upload, no bucket, no link anybody could open: the signature on that paper belongs to the man who signed it and to the customer he signed it for. The trade, said plainly — clearing this browser or losing the phone loses the picture with it, so keep the paper too.',
  },
  {
    title: 'We cannot promise the customer pays',
    body: 'No software can, and anybody who tells you different is selling something. The book shows you what is out there and what has landed. The chasing is still yours, and it always will be.',
  },
  {
    title: 'Put your own name on your own invoices',
    body: 'The badge at the top of this page was drawn for this book. Scania\'s griffin, Volvo\'s iron mark and the rest belong to the people who build those lorries. Your own trading name on your own paperwork — that is the one that holds up.',
  },
  {
    title: 'If you leave, you take the lot',
    body: 'Every ticket downloads as a PDF, and the whole book comes out as one file — every ticket, every paper, every version — that you can keep on a laptop, a card or a message to yourself, and put back if this phone dies. Putting one back only ever adds; it never overwrites a ticket that is already here. Nothing of yours is kept hostage, and it never will be.',
  },
  {
    title: 'The book can break',
    body: 'It is software, and software breaks. It also lives on your own phone rather than on a server of ours, so a dropped handset or a cleared browser takes it with it unless the file has been saved. That is what the save in the drawer is for. If a figure looks wrong, do not send it — check it against your own paperwork and fix it in the book. If it is properly broken, tell us and we will sort it.',
  },
];

// ── THE CODE IT CAME FROM ────────────────────────────────────────────────────
// Brian, 19 December: "researched cowboy protocols". A book that talks like a cowboy and does
// not know the code is wearing the hat and nothing else. So here is the one that was actually
// written down — Gene Autry's Cowboy Code, said on his Melody Ranch radio show from 1947 and
// still printed by his estate — quoted in his own words, numbered as he numbered it, with where
// it comes from printed underneath it. Nothing of it is ours, and that is the point: it is older
// than the product and better than anything we would have written for a product page.
const COWBOY_CODE = [
  'The Cowboy must never shoot first, hit a smaller man, or take unfair advantage.',
  'He must never go back on his word, or a trust confided in him.',
  'He must always tell the truth.',
  'He must be gentle with children, the elderly, and animals.',
  'He must not advocate or possess racially or religiously intolerant ideas.',
  'He must help people in distress.',
  'He must be a good worker.',
  'He must keep himself clean in thought, speech, action, and personal habits.',
  'He must respect women, parents, and his nation’s laws.',
  'The Cowboy is a patriot.',
];

// ── A NOTICE, NOT A TERMS PAGE ───────────────────────────────────────────────
// This was a box with a picture of a road in it, a subtitle in letterspaced capitals,
// and then ten paragraphs of grey on grey — which is what every terms page on the
// internet looks like, and it read like one. But these are not terms. They are thirteen
// lines said out loud by somebody who wants you to trust him with his money, and they
// deserve to be set like a notice nailed to the wall of the yard: one mark, one line,
// and no small print anywhere near it.
//
// So there is no card, no picture, and no grey-on-grey. Each rule carries a drawn mark,
// the titles are stamped, the body is at a size you can read standing up, and the whole
// list hangs off one amber rule down the left, the way a works notice hangs off a nail.
export default function RoadrunnerTerms() {
  const narrow = useNarrow(760);
  const { t } = useRoadrunnerLanguage();

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: narrow ? '20px 15px 44px' : '34px 18px 70px', color: RR.ink }}>
      {/* ── THE HEAD ── */}
      <RoadrunnerPageHead
        tone="paper"
        Mark={LockMark}
        title="the rules"
        standfirst="Fourteen lines, none of them a trap. Written the way we would say it down the phone, not the way a lawyer would bury it. If a line here does not sit right with you, say so and we will change it."
      />

      <div style={{ height: 1, background: RR.birdEmber, opacity: 0.5, marginBottom: narrow ? 20 : 26 }} />

      {/* ── THE TEN, ON ONE RULE ── */}
      <div style={{ borderLeft: `2px solid ${RR.hair}`, paddingLeft: narrow ? 14 : 22 }}>
        {rules.map((rule, i) => (
          <div
            key={rule.title}
            style={{
              paddingTop: i === 0 ? 0 : narrow ? 22 : 26,
              paddingBottom: i === rules.length - 1 ? 0 : narrow ? 22 : 26,
              borderBottom: i === rules.length - 1 ? 'none' : `1px solid rgba(18,19,15,0.10)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: narrow ? 9 : 13 }}>
              <span
                style={{
                  flexShrink: 0,
                  display: 'inline-flex',
                  marginTop: 1,
                }}
              >
                {React.createElement(MARKS[i] || BookMark, { size: narrow ? 17 : 19, tone: RR.birdEmber })}
              </span>
              <span
                style={{
                  fontFamily: condensed,
                  fontSize: narrow ? 15.5 : 17,
                  fontWeight: 800,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  lineHeight: 1.25,
                  color: RR.ink,
                }}
              >
                {t(rule.title)}
              </span>
            </div>
            <div
              style={{
                fontSize: narrow ? 14 : 14.5,
                lineHeight: 1.68,
                color: 'rgba(18,19,15,0.76)',
                marginTop: 8,
                marginLeft: narrow ? 22 : 28,
                maxWidth: '54ch',
              }}
            >
              {t(rule.body)}
            </div>
          </div>
        ))}
      </div>

      {/* ── THE CLOSE ── */}
      <div
        style={{
          marginTop: 32,
          border: `1px solid ${RR.hair}`,
          borderLeft: `3px solid ${RR.birdEmber}`,
          borderRadius: 3,
          background: 'rgba(255,255,255,0.7)',
          padding: narrow ? '14px 14px' : '18px 20px',
          fontSize: narrow ? 14 : 14.5,
          lineHeight: 1.7,
          color: 'rgba(18,19,15,0.84)',
        }}
      >
        {t('That is the whole of it. No small print hiding behind the small print. If we have missed something that matters to you, say so — we would rather change the page than have you sign something you do not agree with.')}
      </div>

      {/* ── THE CODE ────────────────────────────────────────────────────────────
          Set apart from our own lines on purpose, and numbered, because a number here says
          "this is somebody else's list and we are quoting it" — which is the honest thing for
          a borrowed code to do. Our own rules above carry drawn marks and no numbers at all. */}
      <section style={{ marginTop: narrow ? 34 : 42 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
          <h2
            style={{
              margin: 0,
              fontFamily: condensed,
              fontSize: narrow ? 18 : 20,
              fontWeight: 800,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: RR.ink,
            }}
          >
            {t('the code')}
          </h2>
          <span
            style={{
              fontFamily: mono,
              fontSize: 9,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: RR.muted,
            }}
          >
            {t('gene autry · 1947')}
          </span>
        </div>

        <p
          style={{
            margin: '9px 0 0',
            fontSize: narrow ? 13.5 : 14,
            lineHeight: 1.68,
            color: 'rgba(18,19,15,0.74)',
            maxWidth: '56ch',
          }}
        >
          {t('Not a code we invented for a product page. Gene Autry said these on his radio show and his estate still prints them, and they were written for children — which is why not one of them needs a lawyer.')}
        </p>

        <ol style={{ listStyle: 'none', margin: '16px 0 0', padding: 0, borderTop: `1px solid ${RR.hair}` }}>
          {COWBOY_CODE.map((line, i) => (
            <li
              key={line}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: narrow ? 10 : 14,
                padding: '9px 0',
                borderBottom: '1px solid rgba(18,19,15,0.08)',
              }}
            >
              <span
                style={{
                  flexShrink: 0,
                  fontFamily: mono,
                  fontSize: 10,
                  letterSpacing: '0.08em',
                  color: RR.birdEmber,
                  paddingTop: 3,
                }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span style={{ fontSize: narrow ? 13.5 : 14, lineHeight: 1.62, color: 'rgba(18,19,15,0.86)' }}>
                {t(line)}
              </span>
            </li>
          ))}
        </ol>

        <p style={{ margin: '12px 0 0', fontSize: 11.5, lineHeight: 1.65, color: RR.muted }}>
          {t('Quoted from')}{' '}
          <a
            href="https://www.geneautry.com/geneautry/geneautry_cowboycode.php"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#8A2A0E' }}
          >
            {t('Gene Autry’s Cowboy Code')}
          </a>
          {', '}
          {t('© Autry Qualified Interest Trust.')}
        </p>
      </section>

      <Link
        to="/roadrunner"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          marginTop: 26,
          fontFamily: condensed,
          fontSize: 12,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: '#FFF0C9',
          background: RR.cab,
          border: '1px solid rgba(233,220,192,0.24)',
          borderRadius: 3,
          padding: '12px 20px',
          textDecoration: 'none',
          fontWeight: 800,
          boxShadow: '0 12px 26px -16px rgba(11,9,16,0.85)',
        }}
      >
        {t('← back to the book')}
      </Link>
    </div>
  );
}