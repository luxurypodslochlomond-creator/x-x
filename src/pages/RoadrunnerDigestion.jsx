import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { book } from '@/components/roadrunner/bookStore';
import { listPodIds } from '@/components/roadrunner/podStore';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { LAMP } from '@/components/roadrunner/jobs/jobTraffic';
import { digestBook } from '@/components/roadrunner/digestion/digestBook';
import RoadrunnerPageHead from '@/components/roadrunner/RoadrunnerPageHead';
import { PlateMark } from '@/components/roadrunner/RoadrunnerMarks';
import useNarrow from '@/components/roadrunner/useNarrow';

// ── THE DIGESTION: THE WHOLE BOOK, READ ──────────────────────────────────────
// The answer to "is it all connected". Every other room in this product holds one kind of thing —
// the sheet holds jobs, the book holds tickets, the wagon holds dates, the readings hold hours — and
// none of them can see the others. A man's actual question at seven in the morning is not "what is
// on the sheet", it is "what is holding my money up, and what do I do first". That question needs
// all of it at once, which is why this room exists.
//
// ── WHY THERE IS NO MODEL IN IT ─────────────────────────────────────────────
// Because there is no room for a confident mistake here. Every sentence on this page is arithmetic
// on figures he typed himself, so it can be checked by hand, argued with, and it reads the same
// tomorrow. The page says its own inputs out loud — how many jobs, tickets and wagons it read — so
// nobody has to take its word for anything. A reading that will not show its working is a horoscope,
// and a horoscope about a man's money is an insult.
//
// ── WHAT IT CANNOT KNOW, AND DOES NOT PRETEND TO ────────────────────────────
// What a customer intends. What a border will ask for. Whether a load will be paid. Those are not
// arithmetic, so they are not here. Everything it does say points at the room where it can be acted
// on, in one tap, and nothing on this page has been sent anywhere.
const TONE = {
  red: LAMP.red,
  amber: LAMP.amber,
  quiet: RR.faint,
};

const unwrap = (page) => (Array.isArray(page) ? page : page?.items || []);

export default function RoadrunnerDigestion() {
  const { t } = useRoadrunnerLanguage();
  const narrow = useNarrow(640);
  const [reading, setReading] = useState(null);

  useEffect(() => {
    let active = true;
    (async () => {
      const [jobs, invoices, vehicles] = await Promise.all([
        book.RoadrunnerJob.list({ sort: '-created_date', limit: 500 }),
        book.RoadrunnerInvoice.list({ sort: '-created_date', limit: 500 }),
        book.RoadrunnerVehicle.list({ limit: 200 }),
      ]);
      if (!active) return;
      setReading(
        digestBook({
          jobs: unwrap(jobs),
          invoices: unwrap(invoices),
          vehicles: unwrap(vehicles),
          readings: book.RoadrunnerReadings.get(),
          podIds: await listPodIds().catch(() => null),
        })
      );
    })();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div style={{ padding: narrow ? '20px 16px 28px' : '26px 18px 40px', color: RR.bone }}>
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        <RoadrunnerPageHead
          Mark={PlateMark}
          tone="cab"
          title="overview"
          standfirst="Jobs, invoices, wagon dates and driving hours, read together. Every figure comes from your own records."
        />

        {!reading ? (
          <div style={{ ...mono, fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.faint }}>
            {t('reading the book…')}
          </div>
        ) : (
          <>
            {/* ── WHAT WENT IN ────────────────────────────────────────────────
                The working, printed before the answer. A man can see at a glance whether the
                book it read is the book he thinks he has. */}
            <div
              style={{
                ...mono,
                fontSize: 9,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: RR.faint,
                marginBottom: 14,
                lineHeight: 1.9,
              }}
            >
              {t('read')} · {reading.read.jobs} {t('jobs')} · {reading.read.tickets} {t('tickets')} ·{' '}
              {reading.read.wagons} {t('wagons')} · {reading.read.papers}
            </div>

            {reading.next ? (
              <div
                style={{
                  border: `1px solid ${RR.steel}`,
                  borderLeft: `3px solid ${TONE[reading.next.tone]}`,
                  background: RR.panel,
                  borderRadius: 3,
                  padding: '13px 14px',
                  marginBottom: 16,
                }}
              >
                <div style={{ ...mono, fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: TONE[reading.next.tone], marginBottom: 6 }}>
                  {t('do this first')}
                </div>
                <div
                  style={{
                    fontFamily: condensed,
                    fontSize: narrow ? 20 : 22,
                    fontWeight: 800,
                    lineHeight: 1.2,
                    letterSpacing: '-0.01em',
                    color: RR.bone,
                  }}
                >
                  {t(reading.next.what)}
                </div>
                <div style={{ fontSize: 13, lineHeight: 1.6, color: RR.dim, marginTop: 6 }}>{t(reading.next.detail)}</div>
                <Link
                  to={reading.next.to}
                  style={{
                    ...mono,
                    display: 'inline-block',
                    marginTop: 11,
                    fontSize: 9.5,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: RR.amber,
                    textDecoration: 'none',
                  }}
                >
                  {t('open it')} →
                </Link>
              </div>
            ) : null}

            {reading.lines.length > 1 ? (
              <div style={{ borderTop: `1px solid ${RR.steel}`, marginBottom: 18 }}>
                {reading.lines.slice(1).map((entry) => (
                  <Link
                    key={entry.key}
                    to={entry.to}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 10,
                      padding: '11px 0',
                      borderBottom: `1px solid ${RR.steel}`,
                      textDecoration: 'none',
                    }}
                  >
                    <span style={{ width: 6, height: 6, borderRadius: 99, background: TONE[entry.tone], flexShrink: 0, marginTop: 7 }} />
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ display: 'block', fontSize: 14, lineHeight: 1.4, color: RR.bone, fontWeight: 600 }}>{t(entry.what)}</span>
                      <span style={{ display: 'block', fontSize: 12.5, lineHeight: 1.5, color: RR.dim, marginTop: 3 }}>
                        {t(entry.detail)}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            ) : null}

            {reading.square ? (
              <div style={{ borderLeft: `2px solid #5FB894`, paddingLeft: 11, marginBottom: 18 }}>
                <div style={{ fontFamily: condensed, fontSize: 19, fontWeight: 800, lineHeight: 1.25 }}>
                  {t(reading.headline)}
                </div>
                <div style={{ fontSize: 13, lineHeight: 1.6, color: RR.dim, marginTop: 5 }}>
                  {reading.read.jobs || reading.read.tickets
                    ? t('nothing is stuck: every ticket has been asked for and every paper has moved.')
                    : t('Add your first job to start seeing what needs attention.')}
                </div>
                {!reading.read.jobs && !reading.read.tickets ? (
                  <Link to="/roadrunner/jobs" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, color: RR.amber, fontSize: 14, fontWeight: 700 }}>
                    {t('open jobs')} →
                  </Link>
                ) : null}
              </div>
            ) : null}

            {/* ── THE HONEST FOOT ────────────────────────────────────────────
                Said once, at the bottom, in the same size as the rest of the machinery: this page
                cannot invent, and it has not sent anything anywhere. That is the whole promise, and
                it is the reason a man can act on it. */}
            <div
              style={{
                ...mono,
                fontSize: 9,
                letterSpacing: '0.12em',
                lineHeight: 1.9,
                textTransform: 'uppercase',
                color: RR.faint,
                borderTop: `1px solid ${RR.steel}`,
                paddingTop: 11,
              }}
            >
              {t('arithmetic on this handset only · nothing sent · nothing guessed')}
            </div>
          </>
        )}
      </div>
    </div>
  );
}