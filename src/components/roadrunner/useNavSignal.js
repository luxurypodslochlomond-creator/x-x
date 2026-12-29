import { useEffect, useState } from 'react';
import { book } from '@/components/roadrunner/bookStore';
import useBookSignal from '@/components/roadrunner/useBookSignal';
import { railScores } from '@/components/roadrunner/railScores';

// ── THE NAVIGATION IS NOT A LIST OF PAGES ──────────────────────────────────────
// Brian, 27 December: "taking notes not intelligent". He was right, and it was the plainest
// fault in the product: the dock carried six words and told him nothing he did not already
// know. A menu is a table of contents. A dock on a working tool should know something.
//
// Then, 29 December, the harder version of the same note: the dock should carry the score
// itself — how much is open behind each door — so a man can see where the work is without
// walking into every room to look. That is what this now reads, and the arithmetic lives in
// railScores.js so the door and the room behind it can never say different things.
//
// It also listens to the book. A count that only refreshed when he changed room would be
// wrong the moment he ticked a POD and stayed put, and a number that is sometimes wrong is
// worse than no number at all.
//
// Nothing is guessed, nothing is generated, nothing is sent. It is read off the same
// device-local book on this handset, so it works at a gate with no signal.
const unwrap = (page) => (Array.isArray(page) ? page : page?.items || []);

export default function useNavSignal(pathname) {
  const version = useBookSignal();
  const [scores, setScores] = useState({});

  useEffect(() => {
    let alive = true;
    (async () => {
      const [jobs, invoices, vehicles, drivers] = await Promise.all([
        book.RoadrunnerJob.list({ sort: '-created_date', limit: 300 }),
        book.RoadrunnerInvoice.list({ sort: '-created_date', limit: 300 }),
        book.RoadrunnerVehicle.list({ limit: 200 }),
        book.RoadrunnerDriver.list({ limit: 200 }),
      ]);
      const counted = railScores({
        jobs: unwrap(jobs),
        invoices: unwrap(invoices),
        vehicles: unwrap(vehicles),
        drivers: unwrap(drivers),
        readings: book.RoadrunnerReadings.get(),
      });
      if (alive) setScores(counted);
    })().catch(() => {
      // A book that will not open is not a reason to put a number on a door.
    });
    return () => {
      alive = false;
    };
  }, [pathname, version]);

  return scores;
}