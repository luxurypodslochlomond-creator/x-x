import { useEffect, useState } from 'react';
import { book } from '@/components/roadrunner/bookStore';
import { drivingLines, tightest, asClock } from '@/components/roadrunner/readings/readingsMaths';
import { daysUntil, dayWords, lampFor } from '@/components/roadrunner/trucks/vehicleLamps';

// ── THE THREE FIGURES THE BINNACLE IS ALLOWED TO SHOW ─────────────────────────
// Brian, 29 December: "custom v8 16 liter scania and contextual to roadrunner 19 and our
// purpose… never seen before but will resonate with drivers and truck owners."
//
// An instrument cluster on a Scania shows a driver the three things he cannot drive without:
// how much of his day is left, what the motor is doing, and what is about to stop him. This
// one shows the same three, except the numbers are his own book rather than a machine's
// sensors — and that is the whole invention. Nobody has put a truck's binnacle on a ledger.
//
// It is not decoration and it is not a metaphor. A needle is a shape; the printed figure is
// the claim. If a dial cannot be fed by something the man actually typed, it sits at rest and
// says so, because a gauge that invents a reading is worse than no gauge at all.
//
// Everything here is read off this handset and nothing leaves it. Same rule as the windscreen:
// arithmetic on his own figures, no model, no guess, no network.

const pounds = (value) => `£${Math.round(Number(value) || 0).toLocaleString('en-GB')}`;

// The local store returns a plain array; an older build could hand back a page. Both are read
// the same way so a dial never goes blank because of a shape.
const items = (value) => (Array.isArray(value) ? value : value?.items || []);

const clamp = (value) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));

// What a dial looks like before the book has been read, and when it is empty. Nothing invented.
export const BINNACLE_REST = {
  ready: false,
  hours: { value: 0, figure: '—', label: 'hours', tone: 'quiet' },
  owed: { value: 0, figure: '—', label: 'out and not in', tone: 'quiet', paid: '—' },
  next: null,
};

export function useBinnacle() {
  const [state, setState] = useState(BINNACLE_REST);

  useEffect(() => {
    let alive = true;

    (async () => {
      const [jobs, invoices, vehicles, drivers] = await Promise.all([
        book.RoadrunnerJob.list({ sort: '-created_date', limit: 500 }),
        book.RoadrunnerInvoice.list({ sort: '-created_date', limit: 500 }),
        book.RoadrunnerVehicle.list({ limit: 200 }),
        book.RoadrunnerDriver.list({ limit: 200 }),
      ]);
      if (!alive) return;

      const tickets = items(invoices);

      // ── THE LEFT DIAL: WHAT IS LEFT OF THE DAY ────────────────────────────
      // Not "hours driven" — the number a man needs at four in the morning is the number he
      // still has. It is the tightest of the three limits, because the one that stops him is
      // whichever has the least room, and a dial showing the loosest of the three would be a
      // comfortable lie. An empty readings page shows no reading rather than a full tank.
      const readings = book.RoadrunnerReadings.get();
      const filled = Boolean(
        readings && (readings.today_h || readings.week_h || readings.fortnight_h)
      );
      const tight = tightest(drivingLines(readings || {}));
      const hours = filled
        ? {
            value: clamp(tight.left / tight.limit),
            figure: asClock(tight.left),
            label: tight.over ? `over ${tight.name}` : `left ${tight.name}`,
            tone: tight.over ? 'red' : tight.tight ? 'amber' : 'clear',
          }
        : { value: 0, figure: '—', label: 'hours not filled in', tone: 'quiet' };

      // ── THE RIGHT DIAL: MONEY THAT IS OUT AND NOT IN ──────────────────────
      // The needle's position is relative to the biggest ticket he has ever written, because a
      // gauge needs a scale and there is no honest one for money. The printed figure is the
      // truth; the sweep is only the shape of it. Nothing out, needle at rest.
      const sent = tickets.filter((ticket) => ticket.status === 'sent');
      const owedTotal = sent.reduce((sum, ticket) => sum + (Number(ticket.total) || 0), 0);
      const biggest = tickets.reduce((most, ticket) => Math.max(most, Number(ticket.total) || 0), 0);
      const paidTotal = tickets
        .filter((ticket) => ticket.status === 'paid')
        .reduce((sum, ticket) => sum + (Number(ticket.total) || 0), 0);
      const owed = {
        value: biggest ? clamp(owedTotal / biggest) : 0,
        figure: pounds(owedTotal),
        label: sent.length
          ? `${sent.length} sent, not in`
          : 'nothing out and not in',
        tone: owedTotal ? 'amber' : 'quiet',
        paid: pounds(paidTotal),
      };

      // ── UNDER THE GLASS: THE NEXT THING THAT STOPS THE WAGON ──────────────
      // Every date on every wagon, nearest first. Overdue sorts ahead of everything, because a
      // date that has already gone is not "coming up".
      //
      // ── AND THE MEN'S DATES, WHICH STOP IT JUST AS HARD ───────────────────
      // Brian, 29 December: "and drivers bro". A wagon's test and a driver's card are the same
      // fact to a haulier — the thing that takes the motor off the road this week — so they are
      // counted together here rather than in a second cluster nobody would look at.
      const next =
        [...items(vehicles), ...items(drivers)]
          .flatMap((wagon) => (wagon.lines || []).map((line) => ({ name: line.name, due_on: line.due_on })))
          .map((line) => ({ ...line, days: daysUntil(line.due_on) }))
          .filter((line) => line.days !== null && line.name)
          .sort((a, b) => a.days - b.days)[0] || null;

      setState({
        ready: true,
        hours,
        owed,
        next: next
          ? { name: next.name, when: dayWords(next.days), tone: lampFor(next.due_on).key }
          : null,
        counts: { jobs: items(jobs).length, tickets: tickets.length },
      });
    })();

    return () => {
      alive = false;
    };
  }, []);

  return state;
}