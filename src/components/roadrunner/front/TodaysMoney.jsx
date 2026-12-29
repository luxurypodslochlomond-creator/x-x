import React from 'react';
import { Link } from 'react-router-dom';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { LockMark } from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import useMoneyAtRisk from '@/components/roadrunner/front/useMoneyAtRisk';

// ── WHAT THE MONEY IS WAITING FOR ─────────────────────────────────────────────
// The dial above says how many tickets are out. This says why they have not been paid,
// in the order the money hurts, without a single tap to go looking for it. It is the
// whole point of the automation: a haulier opens the book in the morning and the first
// thing he reads is the three things standing between him and his own money.
//
// It draws nothing when there is nothing wrong, which is the correct amount of noise.
const money = (amount, currency) =>
  new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: currency || 'GBP',
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);

export default function TodaysMoney() {
  const { t } = useRoadrunnerLanguage();
  const read = useMoneyAtRisk();
  if (!read || !read.items.length) return null;

  const top = read.items.slice(0, 3);
  const currency = top[0]?.ticket?.currency;
  const headline = read.held.length
    ? t(read.held.length === 1 ? '1 ticket cannot be paid yet' : '{n} tickets cannot be paid yet', { n: read.held.length })
    : read.late.length
      ? t(read.late.length === 1 ? '1 ticket is past due' : '{n} tickets are past due', { n: read.late.length })
      : t(read.unsent.length === 1 ? '1 ticket is written and not sent' : '{n} tickets are written and not sent', { n: read.unsent.length });
  const showing = read.heldMoney || read.lateMoney;

  return (
    <section aria-labelledby="rr-money-title" style={{ marginTop: 18 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10, marginBottom: 7 }}>
        <span id="rr-money-title" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.signRed }}>
          <LockMark size={12} tone={RR.signRed} /> {t('holding the money')}
        </span>
        {showing > 0 ? (
          <strong style={{ fontFamily: condensed, fontSize: 15, fontWeight: 800, letterSpacing: '0.02em', color: RR.bone }}>
            {money(showing, currency)}
          </strong>
        ) : null}
      </div>

      <p style={{ fontFamily: condensed, fontSize: 13, lineHeight: 1.45, color: RR.faint, margin: '0 0 10px' }}>
        {headline}
      </p>

      <div style={{ display: 'grid', gap: 7 }}>
        {top.map((row, index) => (
          <Link
            key={row.ticket.id || index}
            to="/roadrunner/book"
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 10,
              padding: '10px 11px',
              background: RR.panel,
              borderLeft: `3px solid ${row.ticket.status === 'draft' ? RR.amber : RR.signRed}`,
              borderRadius: 2,
              textDecoration: 'none',
              color: RR.bone,
            }}
          >
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{ display: 'block', fontFamily: condensed, fontSize: 14, fontWeight: 800, letterSpacing: '0.04em', textTransform: 'uppercase', lineHeight: 1.15, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {row.ticket.invoice_number || t('ticket')}
              </span>
              <span style={{ display: 'block', fontFamily: mono, fontSize: 9.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: RR.faint, marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {row.ticket.customer_name || t('no customer on it')}
              </span>
              <span style={{ display: 'block', fontFamily: condensed, fontSize: 12.5, lineHeight: 1.35, color: RR.signRed, marginTop: 5 }}>
                {t(row.reason)}{row.others > 0 ? ` · ${t(row.others === 1 ? 'and 1 more' : 'and {n} more', { n: row.others })}` : ''}
              </span>
            </span>
            <strong style={{ fontFamily: condensed, fontSize: 14, fontWeight: 800, letterSpacing: '0.02em', flexShrink: 0 }}>
              {money(row.amount, row.ticket.currency)}
            </strong>
          </Link>
        ))}
      </div>

      {read.podsOut > 0 ? (
        <p style={{ fontFamily: condensed, fontSize: 12.5, lineHeight: 1.45, color: RR.faint, margin: '9px 0 0' }}>
          {t(read.podsOut === 1 ? '1 job has no POD back yet.' : '{n} jobs have no POD back yet.', { n: read.podsOut })}
        </p>
      ) : null}
    </section>
  );
}