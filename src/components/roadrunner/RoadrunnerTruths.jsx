import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { book } from '@/components/roadrunner/bookStore';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import '@/components/roadrunner/roadrunner-truths.css';

/* ── THE FIGURES THIS BOOK WILL NOT FAKE ───────────────────────────────────────
   Brian, 28 December: "make any data points morally and ethically coolasfuck…
   intelligence coolasfuck where relevant."

   Every haulage product on earth opens with a dashboard: loads moved, miles run, money
   earned, a green arrow going up. Those figures are flattering, and none of them is a
   reason to trust the thing printing your invoice.

   So the yard carries a different set of figures — the ones that are true because of
   what the book refuses to do rather than because of what it has done. Nothing is sent
   off the handset. Nothing is guessed. A rate that moved keeps its old self, in the
   open. The papers travel with the work. And there is no column anywhere for a driver
   to be ranked in, because a book that ranks men teaches them to lie to it.

   Two of these are absolutes and are always shown, because they are true on the first
   day and on the thousandth. The rest are counted from the book itself and simply do
   not appear until they are real — a nought on this plate would read as a feature that
   is switched off, not as a promise that is being kept. */
const unwrap = (page) => (Array.isArray(page) ? page : page?.items || []);

export default function RoadrunnerTruths() {
  const { t } = useRoadrunnerLanguage();
  const [held, setHeld] = useState(null);

  useEffect(() => {
    let active = true;
    (async () => {
      const [invoices, revisions] = await Promise.all([
        book.RoadrunnerInvoice.list({ limit: 500 }),
        book.RoadrunnerRevision.list({ limit: 500 }),
      ]);
      if (!active) return;
      const tickets = unwrap(invoices);
      setHeld({
        papers: tickets.reduce((n, ticket) => n + (ticket.documents?.length || 0), 0),
        repriced: tickets.filter((ticket) => (ticket.reprice_note || '').trim()).length,
        kept: unwrap(revisions).length,
      });
    })();
    return () => {
      active = false;
    };
  }, []);

  const figures = [
    {
      figure: '0',
      label: t('things sent off this handset'),
      note: t('No account, no server, no tracker. The book is here or it is nowhere.'),
    },
    held?.kept
      ? {
          figure: String(held.kept),
          label: t('old versions kept'),
          note: t('A rate that moved is shown as it was, not quietly overwritten.'),
        }
      : null,
    held?.papers
      ? {
          figure: String(held.papers),
          label: t('papers held with the work'),
          note: t('The signed POD and the CMR travel with the ticket they belong to.'),
        }
      : null,
    held?.repriced
      ? {
          figure: String(held.repriced),
          label: t('tickets repriced in the open'),
          note: t('The change is printed on the invoice, not discovered by the customer.'),
        }
      : null,
    {
      figure: '0',
      label: t('figures guessed'),
      note: t('Every rate is the one you typed. The book only does the sums.'),
    },
  ].filter(Boolean);

  return (
    <section className="rrf-truths" aria-label={t('What this book can prove')}>
      <div className="rrf-truths-head">
        <span className="rrf-truths-kicker">{t('what this book can prove')}</span>
        <Link to="/RoadrunnerArchive" className="rrf-truths-door">{t('every version kept')} →</Link>
      </div>
      <div className="rrf-truths-grid">
        {figures.map((item) => (
          <div key={item.label} className="rrf-truth">
            <span className="rrf-truth-figure">{item.figure}</span>
            <span className="rrf-truth-label">{item.label}</span>
            <span className="rrf-truth-note">{item.note}</span>
          </div>
        ))}
      </div>
      <p className="rrf-truths-foot">
        {t('No load is sold here, no driver is ranked, and no figure is invented to make a page look busier.')}
      </p>
    </section>
  );
}