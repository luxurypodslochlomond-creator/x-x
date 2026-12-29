import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { book } from '@/components/roadrunner/bookStore';
import { listPodIds } from '@/components/roadrunner/podStore';
import { digestBook } from '@/components/roadrunner/digestion/digestBook';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE INTELLIGENCE, ON THE FIRST SCREEN, IN ONE LINE ────────────────────────
// Brian, 27 December: "where's intelligence here feels like eating through treacle". He was
// standing on the yard, where the answer is: it was two taps away, inside a room called the
// digestion, behind a door a man had to know to look for. A thing you have to go looking for
// is not intelligence, it is a cupboard.
//
// So the reading of the whole book is printed on the yard, under the motor, in one line: the
// single next thing that needs him. Not a dashboard, not four figures and a chart — one line,
// chosen by the rule the digestion prints (money first, because money is the only thing on
// here that somebody else is waiting for), and the whole line is the way in: tap it and you are
// in the room with the working shown.
//
// It is arithmetic on what he already typed, on this handset, and nothing is sent. And when
// there is nothing in the book yet it says nothing at all rather than a row of noughts, because
// a first screen made of noughts is a screen that looks broken on the day it matters most.
const TONE = {
  red: '#B3261E',
  amber: '#9B6F28',
  quiet: '#9A8F7E',
};

const unwrap = (page) => (Array.isArray(page) ? page : page?.items || []);

export default function YardNext() {
  const { t } = useRoadrunnerLanguage();
  const [read, setRead] = useState(null);

  useEffect(() => {
    let active = true;
    (async () => {
      const [jobs, invoices, vehicles, drivers] = await Promise.all([
        book.RoadrunnerJob.list({ sort: '-created_date', limit: 500 }),
        book.RoadrunnerInvoice.list({ sort: '-created_date', limit: 500 }),
        book.RoadrunnerVehicle.list({ limit: 200 }),
        book.RoadrunnerDriver.list({ limit: 200 }),
      ]);
      if (!active) return;
      setRead(
        digestBook({
          jobs: unwrap(jobs),
          invoices: unwrap(invoices),
          vehicles: unwrap(vehicles),
          drivers: unwrap(drivers),
          readings: book.RoadrunnerReadings.get(),
          podIds: await listPodIds().catch(() => null),
        })
      );
    })();
    return () => {
      active = false;
    };
  }, []);

  // An empty book says nothing. A stranger's first look at the yard should be the motor, not a
  // row of noughts and a job he has not got.
  if (!read || (!read.read.jobs && !read.read.tickets)) return null;

  const line = read.next;
  const rule = line ? TONE[line.tone] || TONE.quiet : '#5FB894';

  return (
    <Link
      to={read.next ? read.next.to : '/roadrunner/digestion'}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        margin: '0 14px 12px',
        padding: '11px 13px',
        background: 'rgba(255,255,255,0.66)',
        border: `1px solid ${RR.hair}`,
        borderLeft: `3px solid ${rule}`,
        borderRadius: 3,
        textDecoration: 'none',
        color: RR.ink,
      }}
    >
      <span style={{ flex: 1, minWidth: 0 }}>
        <span
          style={{
            display: 'block',
            fontFamily: mono,
            fontSize: 9,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: RR.muted,
          }}
        >
          {line ? t('what needs you') : t('read together')}
        </span>
        <span
          style={{
            display: 'block',
            fontFamily: condensed,
            fontSize: 19,
            fontWeight: 800,
            lineHeight: 1.2,
            letterSpacing: '-0.01em',
            marginTop: 3,
          }}
        >
          {t(line ? line.what : read.headline)}
        </span>
      </span>
      <span style={{ fontFamily: mono, fontSize: 15, color: RR.muted, flexShrink: 0 }} aria-hidden="true">
        →
      </span>
    </Link>
  );
}