import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import RoadrunnerPageHead from '@/components/roadrunner/RoadrunnerPageHead';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import {
  BookMark, LockMark, PaperMark, PencilMark, PercentMark,
  ArchiveMark, RoadMark, CameraMark,
} from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import RuleSheet from '@/components/roadrunner/rules/RuleSheet';

// One drawn mark per rule, in the order the rules are written below — a picture of the
// thing being said instead of a numeral counting off a list. Kept in step with the rules.
const MARKS = [BookMark, LockMark, PaperMark, PencilMark, ArchiveMark, CameraMark, PercentMark, RoadMark];

// ── EIGHT LINES, NOT FOURTEEN ────────────────────────────────────────────────
// Every line that was true got written down, and a page that says everything true says
// nothing a man remembers. These are the eight he would actually say in a lay-by.
const rules = [
  {
    title: 'What this is not',
    body: 'It is not a marketplace, it will not find you work, and it takes not one penny of what you earn.',
  },
  {
    title: 'Your figures and your papers are your own',
    body: 'Your rates, your customers, your money, every POD you attach. Only the admin account on this book can open any of it.',
  },
  {
    title: 'What you type is what prints',
    body: 'The ticket says exactly what you put in it, down to the penny. Have a look at the rate, the quantity and the customer before it goes.',
  },
  {
    title: 'If you change a rate, say so',
    body: 'There is a box for it on every invoice, and what you write there prints on the ticket. A customer who finds a different number stops believing every other one on the page — and he is right to.',
  },
  {
    title: 'Nothing you change is lost',
    body: 'Save a change to a ticket already on the book and the version you replaced is kept whole first: same jobs, same rates, same VAT, same total. The ticket you first sent can always be produced.',
  },
  {
    title: 'The picture of the POD stays on your phone',
    body: 'Photograph a signed POD and it is kept on this handset, never sent to us. Clearing the browser or losing the phone loses the picture, so keep the paper too.',
  },
  {
    title: 'We cannot promise the customer pays',
    body: 'No software can. The book shows you what is out there and what has landed; the chasing is still yours, and it always will be.',
  },
  {
    title: 'If you leave, you take the lot',
    body: 'Every ticket comes out as a PDF and the whole book as one file you can put back if a phone dies. Nothing of yours is kept hostage, and it never will be.',
  },
];

// ── THE CODE IT CAME FROM ────────────────────────────────────────────────────
// A book that talks like a cowboy and does not know the code is wearing the hat and nothing
// else. Gene Autry's Cowboy Code, said on his Melody Ranch show from 1947, quoted in his own
// words and numbered as he numbered it.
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

// ── A PAGE YOU TAP, NOT A PAGE YOU READ ─────────────────────────────────────
// Brian, 22 December: "lots of words and not coolasfuck custom, not native app feel, feels not
// useful to me." He was on this page. Eight two-sentence rules plus a borrowed ten-line code is
// a thousand words on a handset — which is not a terms page, it is a wall.
//
// So the page is now eight rows you can read at a glance, each one opening from the bottom of
// the screen with the whole line in it. Nothing has been cut, softened or reworded: the same
// eight promises are all still here, one tap away, and the borrowed code is a row of its own
// rather than thirty lines of small print under our own.
const row = {
  display: 'flex',
  width: '100%',
  alignItems: 'center',
  gap: 12,
  padding: '17px 4px',
  background: 'none',
  border: 'none',
  borderBottom: '1px solid rgba(18,19,15,0.10)',
  textAlign: 'left',
  cursor: 'pointer',
};

const rowTitle = {
  flex: 1,
  minWidth: 0,
  fontFamily: condensed,
  fontSize: 15,
  fontWeight: 800,
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
  lineHeight: 1.25,
  color: RR.ink,
};

export default function RoadrunnerTerms() {
  const { t } = useRoadrunnerLanguage();
  const [open, setOpen] = useState(null);
  const rule = open?.kind === 'rule' ? rules[open.index] : null;

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: '16px 16px 44px', color: RR.ink }}>
      <RoadrunnerPageHead
        tone="paper"
        Mark={LockMark}
        title="our word"
        standfirst="Eight lines, none of them a trap. Tap the one you want — what the book will do for you, and what it will not pretend to do."
      />

      <div style={{ marginTop: 18, borderTop: '1px solid rgba(18,19,15,0.10)' }}>
        {rules.map((item, i) => {
          const Mark = MARKS[i] || BookMark;
          return (
            <button key={item.title} type="button" onClick={() => setOpen({ kind: 'rule', index: i })} style={row}>
              <Mark size={20} tone={RR.birdEmber} />
              <span style={rowTitle}>{t(item.title)}</span>
              <ChevronRight size={17} color="rgba(18,19,15,0.32)" />
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setOpen({ kind: 'code' })}
          style={{ ...row, borderBottom: 'none' }}
        >
          <BookMark size={20} tone={RR.muted} />
          <span style={{ ...rowTitle, color: 'rgba(18,19,15,0.66)' }}>{t('the code it came from')}</span>
          <ChevronRight size={17} color="rgba(18,19,15,0.32)" />
        </button>
      </div>

      <p style={{ margin: '18px 0 0', fontSize: 14.5, lineHeight: 1.65, color: 'rgba(18,19,15,0.7)' }}>
        {t('That is the whole of it. If a line does not sit right with you, say so and we will change it.')}
      </p>

      <Link
        to="/roadrunner/book"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          marginTop: 22,
          fontFamily: condensed,
          fontSize: 12,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: '#FFF0C9',
          background: RR.cab,
          border: '1px solid rgba(233,220,192,0.24)',
          borderRadius: 8,
          padding: '14px 20px',
          textDecoration: 'none',
          fontWeight: 800,
          boxShadow: '0 12px 26px -16px rgba(11,9,16,0.85)',
        }}
      >
        {t('← back to the book')}
      </Link>

      <RuleSheet
        open={!!rule}
        onClose={() => setOpen(null)}
        title={rule ? t(rule.title) : ''}
        Mark={rule ? MARKS[open.index] || BookMark : null}
      >
        {rule ? t(rule.body) : null}
      </RuleSheet>

      <RuleSheet
        open={open?.kind === 'code'}
        onClose={() => setOpen(null)}
        title={t('the code it came from')}
        Mark={BookMark}
      >
        <ol style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 10 }}>
          {COWBOY_CODE.map((line, i) => (
            <li key={line} style={{ display: 'flex', gap: 10 }}>
              <span style={{ flexShrink: 0, fontFamily: mono, fontSize: 10, letterSpacing: '0.08em', color: RR.birdEmber, paddingTop: 4 }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span>{t(line)}</span>
            </li>
          ))}
        </ol>
        <p style={{ margin: '14px 0 0', fontSize: 11.5, lineHeight: 1.65, color: RR.muted }}>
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
      </RuleSheet>
    </div>
  );
}