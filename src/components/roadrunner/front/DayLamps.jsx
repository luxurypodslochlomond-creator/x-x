import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { book } from '@/components/roadrunner/bookStore';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THREE LAMPS, AND EVERY ONE OF THEM IS HIS OWN ─────────────────────────────
// James's page of handwriting, 15 December, had three ticks at the end of every line: POD
// RETURNED · INVOICE SENT · INVOICE PAID. James's note the same day was the other half — the
// dates that stop a wagon earning. Between them they describe the only three things that
// actually hold a haulier's money up, and every one of them is a queue, not a chart:
//
//   a paper missing      the job is finished and nothing proves it
//   a price missing      the paper is in and the ticket has not been written
//   money outstanding    the ticket is out and the money has not landed
//
// So the front door carries three lamps and the count on each, read off this handset in one
// pass, and each row is the way into the room where it gets cleared. No percentages, no trend
// arrows, and no noughts: a queue with nothing in it says so in words, because a row of zeroes
// on a first visit reads as a product that is switched off rather than a morning that is clear.
const unwrap = (page) => (Array.isArray(page) ? page : page?.items || []);

const today = () => new Date().toISOString().slice(0, 10);

export default function DayLamps() {
  const { t } = useRoadrunnerLanguage();
  const [read, setRead] = useState(null);

  useEffect(() => {
    let active = true;
    (async () => {
      const [jobs, invoices] = await Promise.all([
        book.RoadrunnerJob.list({ sort: '-created_date', limit: 500 }),
        book.RoadrunnerInvoice.list({ sort: '-created_date', limit: 500 }),
      ]);
      if (!active) return;
      const work = unwrap(jobs);
      const tickets = unwrap(invoices);
      const out = tickets.filter((ticket) => ticket.status === 'sent');
      setRead({
        paper: work.filter((job) => !job.pod_returned).length,
        price: work.filter((job) => job.pod_returned && !job.invoice_sent).length,
        money: out.length,
        late: out.filter((ticket) => ticket.due_on && String(ticket.due_on).slice(0, 10) < today()).length,
      });
    })();
    return () => { active = false; };
  }, []);

  const rows = [
    { key: 'paper', to: '/roadrunner/jobs', lamp: RR.signRed, label: t('waiting on a paper') },
    { key: 'price', to: '/roadrunner/book', lamp: RR.amber, label: t('waiting on a price') },
    { key: 'money', to: '/roadrunner/book', lamp: '#5FB894', label: t('waiting on the money') },
  ];

  return (
    <section aria-label={t('what is waiting')} style={{ margin: '0 14px 14px', borderTop: `1px solid ${RR.hair}` }}>
      {rows.map((row) => {
        const count = read ? read[row.key] : null;
        const late = row.key === 'money' && read ? read.late : 0;
        return (
          <Link
            key={row.key}
            to={row.to}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 11,
              padding: '12px 2px',
              borderBottom: `1px solid ${RR.hair}`,
              textDecoration: 'none',
              color: RR.ink,
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 9,
                height: 9,
                borderRadius: '50%',
                flexShrink: 0,
                background: count === null ? 'transparent' : count ? row.lamp : 'rgba(20,18,16,0.14)',
                border: `1px solid ${count ? row.lamp : RR.hair}`,
                boxShadow: count ? `0 0 0 3px ${row.lamp}1f` : 'none',
              }}
            />
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{ display: 'block', fontFamily: condensed, fontSize: 17, fontWeight: 800, letterSpacing: '0.01em', textTransform: 'uppercase' }}>
                {row.label}
              </span>
              <span style={{ display: 'block', fontFamily: mono, fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: RR.muted, marginTop: 2 }}>
                {count === null ? t('reading the book') : count ? t('{n} on the book', { n: count }) : t('nothing waiting')}
                {late ? ` · ${t('{n} past due', { n: late })}` : ''}
              </span>
            </span>
            <span aria-hidden="true" style={{ fontFamily: condensed, fontSize: 16, fontWeight: 800, color: RR.muted }}>→</span>
          </Link>
        );
      })}
      {read && !read.paper && !read.price && !read.money ? (
        <p style={{ margin: '10px 0 0', fontFamily: condensed, fontSize: 13.5, lineHeight: 1.5, color: RR.dim }}>
          {t('All clear. Nothing on this book is waiting on you.')}
        </p>
      ) : null}
    </section>
  );
}