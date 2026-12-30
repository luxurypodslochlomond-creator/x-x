import React, { useEffect, useState } from 'react';
import { book } from '@/components/roadrunner/bookStore';
import { listPodIds } from '@/components/roadrunner/podStore';
import { mono } from '@/components/roadrunner/roadrunnerUi';
import { groundOf, GROUND_KEY, groundVars } from '@/components/roadrunner/cab/cabGround';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { digestBook } from '@/components/roadrunner/digestion/digestBook';
import RoadrunnerPageHead from '@/components/roadrunner/RoadrunnerPageHead';
import useBookSignal from '@/components/roadrunner/useBookSignal';
import { WayMark } from '@/components/roadrunner/RoadrunnerMarks';
import useNarrow from '@/components/roadrunner/useNarrow';
import WindscreenAhead from '@/components/roadrunner/digestion/WindscreenAhead';
import WindscreenMirrors from '@/components/roadrunner/digestion/WindscreenMirrors';
import WindscreenDash from '@/components/roadrunner/digestion/WindscreenDash';
import '@/components/roadrunner/digestion/windscreen.css';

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
// ── WHY IT IS LAID OUT LIKE A WINDSCREEN ────────────────────────────────────
// Brian, 28 December: "should roadrunner intelligence be like looking out the Scania?" It should,
// and not as decoration: a windscreen is one road ordered by when you will meet it, a pair of
// mirrors holding what is already behind you, and a dash carrying only the figures you put in
// yourself. That is the honest shape of this reading — what is coming, what is kept, what went in —
// and it is the reason the page no longer reads as five equal paragraphs of true things.
//
// The order down the road is not invented here. It is the room's own rule, printed in digestBook:
// money out and not in first, because money is the only thing on the book somebody else is waiting
// for. This page changes how that reading is met, never what it says.
const unwrap = (page) => (Array.isArray(page) ? page : page?.items || []);

export default function RoadrunnerDigestion() {
  const { t } = useRoadrunnerLanguage();
  const narrow = useNarrow(640);
  const [reading, setReading] = useState(null);
  const [behind, setBehind] = useState(null);
  // The ground is the driver's, not the shell's, and it is the same choice he made in the cab:
  // one key, so a man who set the glass quiet at four in the morning does not have to set it
  // again one door along. See groundVars in cabGround for why this needs no CSS of its own.
  const [mode] = useState(() => {
    try {
      return localStorage.getItem(GROUND_KEY) || 'cab';
    } catch {
      return 'cab';
    }
  });
  const ground = groundOf(mode);

  const bookVersion = useBookSignal();
  useEffect(() => {
    let active = true;
    (async () => {
      const [jobs, invoices, vehicles, revisions, drivers] = await Promise.all([
        book.RoadrunnerJob.list({ sort: '-created_date', limit: 500 }),
        book.RoadrunnerInvoice.list({ sort: '-created_date', limit: 500 }),
        book.RoadrunnerVehicle.list({ limit: 200 }),
        book.RoadrunnerRevision.list({ limit: 500 }),
        book.RoadrunnerDriver.list({ limit: 200 }),
      ]);
      if (!active) return;
      const sheet = unwrap(jobs);
      const tickets = unwrap(invoices);
      const paid = tickets.filter((ticket) => ticket.status === 'paid');
      setBehind({
        paid: paid.length,
        paidTotal: paid.reduce((sum, ticket) => sum + (Number(ticket.total) || 0), 0),
        papersBack: sheet.filter((job) => job.pod_returned).length,
        kept: unwrap(revisions).length,
      });
      setReading(
        digestBook({
          jobs: sheet,
          invoices: tickets,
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
  }, [bookVersion]);

  const empty = reading && !reading.read.jobs && !reading.read.tickets;

  return (
    <div data-ground={ground.key} style={{ ...groundVars(ground), padding: narrow ? '20px 16px 28px' : '26px 18px 40px' }}>
      <div style={{ maxWidth: 'var(--rr-page)', margin: '0 auto' }}>
        <RoadrunnerPageHead
          Mark={WayMark}
          tone="paper"
          title="needs you"
          standfirst="What needs attention, linked to its job, driver or vehicle."
        />
        <p className="rr-next-scope">{t('This browser only. Driver-to-office sync is not connected.')}</p>

        {!reading ? (
          <div style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgb(var(--record-muted))' }}>
            {t('reading the book…')}
          </div>
        ) : (
          <>
            <WindscreenAhead
              next={reading.next}
              rest={reading.lines.slice(1)}
              rule={reading.rule}
              clear={{
                headline: reading.headline,
                detail: empty
                  ? t('Add your first job to start seeing what needs attention.')
                  : t('nothing is stuck: every ticket has been asked for and every paper has moved.'),
                href: empty ? '/roadrunner/jobs' : null,
              }}
            />
            <WindscreenMirrors {...behind} />
            <WindscreenDash read={reading.read} />

            {/* ── THE HONEST FOOT ────────────────────────────────────────────
                Said once, at the bottom, in the same size as the rest of the machinery: this page
                cannot invent, and it has not sent anything anywhere. That is the whole promise, and
                it is the reason a man can act on it. */}
            <div
              style={{
                fontFamily: mono,
                fontSize: 12,
                letterSpacing: 0,
                lineHeight: 1.6,
                color: 'rgb(var(--record-muted))',
                borderTop: '1px solid rgb(var(--record-ink) / .14)',
                paddingTop: 11,
              }}
            >
              {t('Checkable rules on entered records, not an AI verdict. Missing records are not checked.')}
            </div>
          </>
        )}
      </div>
    </div>
  );
}