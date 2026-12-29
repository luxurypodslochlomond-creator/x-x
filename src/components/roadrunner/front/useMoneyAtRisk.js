import { useEffect, useState } from 'react';
import { book } from '@/components/roadrunner/bookStore';
import { moneyAtRisk } from '@/components/roadrunner/front/moneyAtRisk';

const unwrap = (page) => (Array.isArray(page) ? page : page?.items || []);

// Observations from the entire device-local book, not a payment or compliance decision.
export default function useMoneyAtRisk() {
  const [read, setRead] = useState(null);

  useEffect(() => {
    let active = true;
    (async () => {
      const [jobs, invoices] = await Promise.all([
        book.RoadrunnerJob.list({ sort: '-created_date' }),
        book.RoadrunnerInvoice.list({ sort: '-created_date' }),
      ]);
      if (!active) return;
      setRead(moneyAtRisk({ invoices: unwrap(invoices), jobs: unwrap(jobs) }));
    })();
    return () => { active = false; };
  }, []);

  return read;
}