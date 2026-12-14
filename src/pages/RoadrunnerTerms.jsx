import React from 'react';
import { Link } from 'react-router-dom';
import RoadrunnerNightRoad from '@/components/roadrunner/RoadrunnerNightRoad';
import RoadrunnerBadge from '@/components/roadrunner/RoadrunnerBadge';
import useNarrow from '@/components/roadrunner/useNarrow';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { mono } from '@/components/roadrunner/roadrunnerUi';

// The rules of the book, written the way a haulier would say them out loud rather
// than the way a lawyer would bury them. Every line is something that actually
// matters when money and paperwork are involved.
const rules = [
  {
    title: 'What this is',
    body: 'Roadrunner is a book for keeping your own jobs and turning them into invoices. It is yours. It is not a marketplace, it does not find you work, and it takes no cut of anything you earn.',
  },
  {
    title: 'Your figures are your own',
    body: 'The rates, the customers, the money — that is your business and nobody else on the platform can see it. Only an admin account can open the book.',
  },
  {
    title: 'What you type is what prints',
    body: 'The invoice says exactly what you put in it, down to the penny. Check the rate, the quantity and the customer name before you send it. Once it is out, it is out.',
  },
  {
    title: 'If you change a rate, say so',
    body: 'There is a box for it on every invoice. Use it. A customer who finds a different number to the one they were quoted stops trusting every other number on the page.',
  },
  {
    title: 'VAT is yours to get right',
    body: 'The book adds whatever percentage you give it. Whether that percentage is right for that job, that customer or that load is your call, not ours.',
  },
  {
    title: 'The papers you attach stay private',
    body: 'PODs, CMRs, weighbridge tickets, delivery notes — they go into private storage. They are not published, not indexed, and not readable by anyone except an admin account on this book.',
  },
  {
    title: 'We cannot promise the customer pays',
    body: 'No software can. The book tells you what is out there and what has landed. Chasing it is still your job.',
  },
  {
    title: 'Put your own name on your own invoices',
    body: 'The badge at the top of this page was drawn for this book. Scania\'s griffin, Volvo\'s iron mark and the rest belong to the people who make those lorries. Use your own trading name on your own paperwork.',
  },
  {
    title: 'If you leave, you take the lot',
    body: 'Every invoice downloads as a PDF, any time you like. Nothing of yours is held hostage here.',
  },
  {
    title: 'The book can break',
    body: 'It is software. If a figure looks wrong, do not send it — check it against your own paperwork first and fix it in the book. That is what the edit button is for.',
  },
];

export default function RoadrunnerTerms() {
  const narrow = useNarrow(760);

  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: narrow ? '18px 13px 40px' : '28px 18px 60px' }}>
      <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 8, border: `1px solid ${RR.steel}`, marginBottom: 26 }}>
        <RoadrunnerNightRoad />
        <div style={{ position: 'relative', padding: narrow ? '16px 14px' : '22px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <RoadrunnerBadge size={narrow ? 54 : 66} />
            <div>
              <div style={{ fontFamily: mono, fontSize: narrow ? 17 : 21, fontWeight: 800, letterSpacing: '0.06em', lineHeight: 1.15 }}>
                The rules, in plain words
              </div>
              <div style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: RR.amberDim, marginTop: 7 }}>
                roadrunner · the book
              </div>
            </div>
          </div>
        </div>
      </div>

      <p style={{ fontSize: 15, lineHeight: 1.7, color: 'rgba(245,242,234,0.78)', marginBottom: 26 }}>
        Ten things, none of them a trap. If a lawyer ever needs to read it, this is the whole of it —
        there is nothing hiding behind the small print because there is no small print.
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
                {rule.title}
              </div>
              <div style={{ fontSize: narrow ? 13.5 : 14, lineHeight: 1.65, color: 'rgba(245,242,234,0.66)' }}>
                {rule.body}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 30, borderLeft: `3px solid ${RR.amber}`, paddingLeft: 14, fontSize: 13.5, lineHeight: 1.7, color: 'rgba(245,242,234,0.66)' }}>
        That is the whole of it. Anything not written here is not agreed here.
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
        ← back to the book
      </Link>
    </div>
  );
}