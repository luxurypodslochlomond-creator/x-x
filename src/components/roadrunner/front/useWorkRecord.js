import { useEffect, useState } from 'react';
import { book } from '@/components/roadrunner/bookStore';

const unwrap = (page) => Array.isArray(page) ? page : page?.items || [];
const today = () => new Date().toISOString().slice(0, 10);

// The existing front-page queues, unchanged. No readings are inferred from the drawing.
export default function useWorkRecord() {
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
        hasRecords: Boolean(work.length || tickets.length),
      });
    })();
    return () => { active = false; };
  }, []);
  return read;
}