import React from 'react';
import { Link } from 'react-router-dom';
import RoadrunnerNightRoad from '@/components/roadrunner/RoadrunnerNightRoad';
import RoadrunnerBadge from '@/components/roadrunner/RoadrunnerBadge';
import useNarrow from '@/components/roadrunner/useNarrow';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// The rules of the book, written the way we'd say them down the phone rather than
// the way a lawyer would bury them. Every line is something that actually matters
// when money and paperwork are involved — and nothing here is trying to catch
// anybody out, which is the only reason it can be this short.
const rules = [
  {
    title: 'What this is',
    body: 'Roadrunner is a book for keeping your own jobs and turning them into invoices. It is yours. It is not a marketplace, it will not find you work, and it takes not one penny of what you earn.',
  },
  {
    title: 'Your figures are your own',
    body: 'Your rates, your customers, your money. That is your business — not ours, and not anybody else\'s. Only the admin account on this book can open it. Nobody is looking over your shoulder.',
  },
  {
    title: 'What you type is what prints',
    body: 'The invoice says exactly what you put in it, down to the penny. Have a look at the rate, the quantity and the customer\'s name before you send it. Once it is out, it is out.',
  },
  {
    title: 'If you change a rate, say so',
    body: 'There is a box for it on every invoice. Use it. A customer who finds a different number to the one they were quoted stops believing every other number on the page — and they are right to.',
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
    body: 'Every invoice downloads as a PDF, any time you like. Nothing of yours is kept hostage here, and it never will be.',
  },
  {
    title: 'The book can break',
    body: 'It is software, and software breaks. If a figure looks wrong, do not send it — check it against your own paperwork and fix it in the book. That is what the edit button is for. If it is properly broken, tell us and we will sort it.',
  },
];

export default function RoadrunnerTerms() {
  const narrow = useNarrow(760);
  const { t } = useRoadrunnerLanguage();

  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: narrow ? '18px 13px 40px' : '28px 18px 60px' }}>
      <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 8, border: `1px solid ${RR.steel}`, marginBottom: 26 }}>
        <RoadrunnerNightRoad />
        <div style={{ position: 'relative', padding: narrow ? '16px 14px' : '22px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <RoadrunnerBadge size={narrow ? 54 : 66} />
            <div>
              <div style={{ fontFamily: mono, fontSize: narrow ? 17 : 21, fontWeight: 800, letterSpacing: '0.06em', lineHeight: 1.15 }}>
                {t('The conditions, in plain words')}
              </div>
              <div style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: RR.amberDim, marginTop: 7 }}>
                {t('roadrunner · conditions of carriage')}
              </div>
            </div>
          </div>
        </div>
      </div>

      <p style={{ fontSize: 15, lineHeight: 1.7, color: 'rgba(245,242,234,0.78)', marginBottom: 26 }}>
        {t('Ten things, none of them a trap. Written the way we would say it down the phone, not the way a lawyer would bury it. If a line here does not sit right with you, say so and we will change it.')}
      </p>

      <div style={{ display: 'grid', gap: 0 }}>
        {rules.map((rule, i) => (
          <div
            key={rule.title}
            style={{
              display: 'grid',
              gridTemplateColumns: narrow ? '34px 1fr' : '46px 1fr',
              gap: narrow ? 10 : 16,
              padding: '18px 0',
              borderTop: i === 0 ? `2px solid ${RR.amber}` : '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <div style={{ fontFamily: mono, fontSize: narrow ? 18 : 22, fontWeight: 800, color: RR.amberDim, lineHeight: 1 }}>
              {String(i + 1).padStart(2, '0')}
            </div>
            <div>
              <div style={{ fontSize: narrow ? 15 : 16, fontWeight: 700, marginBottom: 6, letterSpacing: '0.01em' }}>
                {t(rule.title)}
              </div>
              <div style={{ fontSize: narrow ? 13.5 : 14, lineHeight: 1.65, color: 'rgba(245,242,234,0.66)' }}>
                {t(rule.body)}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 30, borderLeft: `3px solid ${RR.amber}`, paddingLeft: 14, fontSize: 13.5, lineHeight: 1.7, color: 'rgba(245,242,234,0.66)' }}>
        {t('That is the whole of it. No small print hiding behind the small print. If we have missed something that matters to you, say so — we would rather change the page than have you sign something you do not agree with.')}
      </div>

      <Link
        to="/roadrunner"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          marginTop: 30,
          fontFamily: mono,
          fontSize: 11,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: RR.cab,
          background: RR.amber,
          borderRadius: 4,
          padding: '11px 18px',
          textDecoration: 'none',
          fontWeight: 700,
        }}
      >
        {t('← back to the book')}
      </Link>
    </div>
  );
}