import { useEffect, useState } from 'react';
import { book } from '@/components/roadrunner/bookStore';
import { moneyAtRisk } from '@/components/roadrunner/front/moneyAtRisk';

const unwrap = (page) => (Array.isArray(page) ? page : page?.items || []);

// The same reading the dial uses, taken one step further: every open ticket put through
// the rules that decide whether it can actually be paid. Read on the phone, from the
// book on the phone, so it works at a gate with no signal.
export default function useMoneyAtRisk() {
  const [read, setRead] = useState(null);

  useEffect(() => {
    let active = true;
    (async () => {
      const [jobs, invoices] = await Promise.all([
        book.RoadrunnerJob.list({ sort: '-created_date', limit: 500 }),
        book.RoadrunnerInvoice.list({ sort: '-created_date', limit: 500 }),
      ]);
      if (!active) return;
      setRead(moneyAtRisk({ invoices: unwrap(invoices), jobs: unwrap(jobs) }));
    })();
    return () => { active = false; };
  }, []);

  return read;
}