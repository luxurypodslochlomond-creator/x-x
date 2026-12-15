import React from 'react';
import { Link } from 'react-router-dom';
import RoadrunnerPageHead from '@/components/roadrunner/RoadrunnerPageHead';
import useNarrow from '@/components/roadrunner/useNarrow';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed } from '@/components/roadrunner/roadrunnerUi';
import {
  BookMark, LockMark, PaperMark, PencilMark, PercentMark,
  ArchiveMark, RoadMark, PlateMark, LoadMark, CrackMark,
  ClipMark, OfficeMark, GateMark,
} from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// One drawn mark per rule, in the order the rules are written below — a picture of the
// thing being said instead of a numeral counting off a list. A sign says what it means;
// a number only says where you are.
// Kept in step with the rules below: the mark for a line is the picture of what it says —
// a kept version is a drawer, a change is a pencil, a statement is a load on one sheet.
const MARKS = [BookMark, LockMark, PaperMark, PlateMark, ArchiveMark, PencilMark, LoadMark, PercentMark, ClipMark, RoadMark, OfficeMark, GateMark, CrackMark];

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
    <div style={{ maxWidth: 720, margin: '0 auto', padding: narrow ? '20px 15px 44px' : '34px 18px 70px' }}>
      {/* ── THE HEAD ── */}
      <RoadrunnerPageHead
        Mark={LockMark}
        title="the rules"
        standfirst="Thirteen lines, none of them a trap. Written the way we would say it down the phone, not the way a lawyer would bury it. If a line here does not sit right with you, say so and we will change it."
      />

      <div style={{ height: 1, background: RR.neon, opacity: 0.85, boxShadow: `0 0 8px ${RR.glow}, 0 0 22px ${RR.glowWide}`, marginBottom: narrow ? 20 : 26 }} />

      {/* ── THE TEN, ON ONE RULE ── */}
      <div style={{ borderLeft: `2px solid ${RR.steel}`, paddingLeft: narrow ? 14 : 22 }}>
        {rules.map((rule, i) => (
          <div
            key={rule.title}
            style={{
              paddingTop: i === 0 ? 0 : narrow ? 22 : 26,
              paddingBottom: i === rules.length - 1 ? 0 : narrow ? 22 : 26,
              borderBottom: i === rules.length - 1 ? 'none' : `1px solid rgba(255,255,255,0.07)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: narrow ? 9 : 13 }}>
              <span
                style={{
                  flexShrink: 0,
                  display: 'inline-flex',
                  marginTop: 1,
                  filter: `drop-shadow(0 0 7px ${RR.amberGlow})`,
                }}
              >
                {React.createElement(MARKS[i] || BookMark, { size: narrow ? 17 : 19, tone: RR.amber })}
              </span>
              <span
                style={{
                  fontFamily: condensed,
                  fontSize: narrow ? 15.5 : 17,
                  fontWeight: 800,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  lineHeight: 1.25,
                  color: RR.bone,
                }}
              >
                {t(rule.title)}
              </span>
            </div>
            <div
              style={{
                fontSize: narrow ? 14 : 14.5,
                lineHeight: 1.68,
                color: 'rgba(245,242,234,0.66)',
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
          border: `1px solid ${RR.steel}`,
          borderLeft: `3px solid ${RR.amber}`,
          borderRadius: 3,
          background: RR.panel,
          padding: narrow ? '14px 14px' : '18px 20px',
          fontSize: narrow ? 14 : 14.5,
          lineHeight: 1.7,
          color: 'rgba(245,242,234,0.82)',
        }}
      >
        {t('That is the whole of it. No small print hiding behind the small print. If we have missed something that matters to you, say so — we would rather change the page than have you sign something you do not agree with.')}
      </div>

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
          color: RR.cab,
          background: RR.amber,
          borderTop: `1px solid ${RR.neonCore}`,
          borderBottom: '2px solid rgba(0,0,0,0.45)',
          borderRadius: 3,
          padding: '12px 20px',
          textDecoration: 'none',
          fontWeight: 800,
          boxShadow: `0 0 18px ${RR.amberGlow}`,
        }}
      >
        {t('← back to the book')}
      </Link>
    </div>
  );
}