import { useEffect, useState } from 'react';
import { book } from '@/components/roadrunner/bookStore';
import { digestBook } from '@/components/roadrunner/digestion/digestBook';

// ── THE NAVIGATION IS NOT A LIST OF PAGES ──────────────────────────────────────
// Brian, 27 December: "taking notes not intelligent". He was right, and it was the plainest
// fault in the product: the dock carried six words and told him nothing he did not already
// know. A menu is a table of contents. A dock on a working tool should know something.
//
// So one door carries a lamp — and it is the same arithmetic the digest room shows, not a
// second opinion. The dock asks the book the question the digest answers: is there anything
// here with weight to it? Money out and not in, a paper that has stopped, a ticket gone with
// nothing behind it, a date about to take a motor off the road. If the only lines the book
// can offer are quiet ones, the lamp stays out, because a lamp that is always on is
// decoration and a man learns to ignore it.
//
// Nothing is guessed, nothing is generated, nothing is sent. It is read off the same
// device-local book on this handset, so it works at a gate with no signal.
const unwrap = (page) => (Array.isArray(page) ? page : page?.items || []);

export default function useNavSignal(pathname) {
  const [needsYou, setNeedsYou] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      const [jobs, invoices, vehicles, drivers] = await Promise.all([
        book.RoadrunnerJob.list({ sort: '-created_date', limit: 300 }),
        book.RoadrunnerInvoice.list({ sort: '-created_date', limit: 300 }),
        book.RoadrunnerVehicle.list({ limit: 200 }),
        book.RoadrunnerDriver.list({ limit: 200 }),
      ]);
      // The photograph store is deliberately not opened here: this runs on every change of
      // room, and a lamp is not worth a trip to IndexedDB six times a minute. Everything the
      // book can prove from its own records still counts.
      const reading = digestBook({
        jobs: unwrap(jobs),
        invoices: unwrap(invoices),
        vehicles: unwrap(vehicles),
        drivers: unwrap(drivers),
        readings: book.RoadrunnerReadings.get(),
        podIds: null,
      });
      if (alive) setNeedsYou(Boolean(reading.next) && reading.next.tone !== 'quiet');
    })().catch(() => {
      // A book that will not open is not a reason to light a lamp at a man.
    });
    return () => {
      alive = false;
    };
  }, [pathname]);

  return needsYou;
}