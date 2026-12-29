import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { book } from '@/components/roadrunner/bookStore';
import { base44 } from '@/api/base44Client';
import { ArchiveMark } from '@/components/roadrunner/RoadrunnerMarks';
import ArchiveRecord from '@/components/roadrunner/ArchiveRecord';
import RoadrunnerPageHead from '@/components/roadrunner/RoadrunnerPageHead';
import useBookSignal from '@/components/roadrunner/useBookSignal';
import BookBackup from '@/components/roadrunner/BookBackup';
import CrossingLamps from '@/components/roadrunner/papers/CrossingLamps';
import PapersWaiting from '@/components/roadrunner/papers/PapersWaiting';
import useNarrow from '@/components/roadrunner/useNarrow';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed, fieldPaper, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE DRAWER ────────────────────────────────────────────────────────────────
// A haulier's paperwork is not the by-product of the job, it is the job. The POD is what
// gets him paid; the CMR is what gets him through a border; the weighbridge ticket is what
// stops an argument about a load three months after it was tipped. That is why the work
// arrives in so many shapes — a pallet of frozen ready meals and a box of cut flowers do
// not want the same trailer, and a consignment of pharmaceuticals wants a printout of the
// temperature it travelled at. None of it can be thrown away, because any of it can be
// asked for.
//
// So this room is not a bin. It is the drawer: every ticket the book has ever issued, the
// papers clipped to each one, and every version each ticket has been through, kept exactly
// as it stood on the day — and searchable by the things a person actually rings up about,
// which is a job number, a customer, or what was on the load.
export default function RoadrunnerArchive() {
  const { t } = useRoadrunnerLanguage();
  const narrow = useNarrow(760);
  const [invoices, setInvoices] = useState([]);
  const [revisions, setRevisions] = useState([]);
  // The sheet, read so a ticket can name the man who carried it. A paper with no driver on it
  // is a paper somebody has to be asked about; a paper with a name on it is an answer.
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  // A book put back from a file has to appear in the drawer without a reload, so the read
  // runs again when the restore says it has finished.
  const [reload, setReload] = useState(0);
  // The keeper's own door. A driver has no business in the post, so this line is only
  // drawn for somebody the platform already calls an admin — and it renders nothing at all
  // while the answer is on its way, rather than flickering a door open and shut.
  const [keeper, setKeeper] = useState(false);
  useEffect(() => {
    base44.auth.me().then((me) => setKeeper(me?.role === 'admin')).catch(() => setKeeper(false));
  }, []);

  const bookVersion = useBookSignal();
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const [inv, rev] = await Promise.all([
        book.RoadrunnerInvoice.list({ sort: '-created_date' }),
        book.RoadrunnerRevision.list({ sort: '-saved_on' }),
      ]);
      setInvoices(Array.isArray(inv) ? inv : inv.items || []);
      setRevisions(Array.isArray(rev) ? rev : rev.items || []);
    };
    load().finally(() => setLoading(false));
  }, [reload, bookVersion]);

  const driverByJobNo = useMemo(() => {
    const map = new Map();
    const counts = new Map();
    for (const job of jobs) {
      const key = String(job.job_no || '').trim();
      counts.set(key, (counts.get(key) || 0) + 1);
      if (job.driver) map.set(job.id, job.driver);
    }
    for (const job of jobs) {
      const key = String(job.job_no || '').trim();
      if (key && counts.get(key) === 1 && job.driver) map.set(`no:${key}`, job.driver);
    }
    return map;
  }, [jobs]);

  const byInvoice = useMemo(() => {
    const map = new Map();
    for (const version of revisions) {
      const list = map.get(version.invoice_id) || [];
      list.push(version);
      map.set(version.invoice_id, list);
    }
    return map;
  }, [revisions]);

  const needle = query.trim().toLowerCase();
  const shown = useMemo(() => {
    if (!needle) return invoices;
    return invoices.filter((invoice) => {
      const hay = [
        invoice.invoice_number,
        invoice.customer_name,
        invoice.customer_ref,
        invoice.customer_email,
        ...(invoice.jobs || []).flatMap((job) => [job.job_no, job.description, job.goods]),
      ].filter(Boolean).join(' ').toLowerCase();
      return hay.includes(needle);
    });
  }, [invoices, needle]);

  const papers = invoices.reduce((n, invoice) => n + (invoice.documents || []).length, 0);
  const figures = [
    { key: t('tickets'), value: invoices.length, tone: RR.birdEmber },
    { key: t('papers'), value: papers, tone: RR.saltire },
    { key: t('versions'), value: revisions.length, tone: '#336B38' },
  ];

  return (
    <div className="rr-work-page rr-paper-page" style={{ padding: narrow ? '20px 16px 28px' : '26px 18px 34px', color: RR.ink }}>
      <div className="rr-work-inner" style={{ maxWidth: 'var(--rr-page-wide)', margin: '0 auto' }}>
        <RoadrunnerPageHead
          tone="paper"
          Mark={ArchiveMark}
          title="papers"
          standfirst="Follow each job to its files and invoice. Check the gaps before sending."
        />

        {/* ── THE SET A BORDER ASKS FOR ────────────────────────────────────────────
            The drawer holds a man's own papers. It said nothing at all about the set a
            border asks for, which is a longer list and a different one — so it sits at
            the top of the room, before the drawer, where a man filling an empty book
            still gets something worth reading. */}
        <p className="rr-work-note">{t('This browser holds this book, not a live shared fleet record. A file attached here does not confirm the customer received it or will pay.')}</p>

        {/* ── AND THE PAPERS THAT ARE NOT ON A TICKET YET ──────────────────────────
            The drawer counted only what was clipped to a ticket, so a POD taken on the
            sheet was invisible in the one room built to hold papers. It reads the sheet
            now, and says what is waiting, for which customer and by which driver. */}
        <PapersWaiting invoices={invoices} reload={reload} onJobs={setJobs} loading={loading} />

        {/* ── NOTHING IS COUNTED UNTIL THERE IS SOMETHING TO COUNT ──────────────────
            Brian, 15 December: "in papers rules your say it look dead and not working".
            He was reading an empty book, and an empty drawer used to open on three big
            zeros, a search box that could find nothing, and a line of grey small print.
            Three figures at nought is not an empty state, it is a broken-looking one: a
            man cannot tell whether the drawer is empty or the drawer is faulty.

            So the instruments only appear once they are reading something. An empty
            drawer says what it is for and gives him the one door that fills it. */}
        {invoices.length > 0 ? (
        <div style={{ display: 'flex', gap: narrow ? 18 : 30, marginBottom: 18 }}>
          {figures.map((figure) => (
            <div key={figure.key}>
              <div style={{ fontFamily: mono, fontSize: narrow ? 19 : 22, fontWeight: 800, letterSpacing: '-0.02em', color: figure.tone }}>
                {figure.value}
              </div>
              <div style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.muted, marginTop: 3 }}>
                {figure.key}
              </div>
            </div>
          ))}
        </div>
        ) : null}

        {/* A search field with nothing behind it is a field that does not work. It is
            only here once there is a drawer to search. */}
        {invoices.length > 0 ? (
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('a job number, a customer, what was on the load')}
          aria-label={t('Search the archive')}
          style={{ ...fieldPaper, marginBottom: 18 }}
        />
        ) : null}



        {loading ? (
          <div style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.muted, padding: '40px 0' }}>
            {t('opening the drawer…')}
          </div>
        ) : shown.length === 0 && invoices.length === 0 ? (
          /* The drawer is not broken, it is waiting — and it says so in a plate, with the
             one door that fills it, rather than in a line of grey type. */
          <div
            style={{
              border: `1px solid ${RR.hair}`,
              borderLeft: `3px solid ${RR.birdEmber}`,
              borderRadius: 3,
              background: 'rgba(255,255,255,0.7)',
              padding: narrow ? '15px 15px 17px' : '19px 22px 21px',
            }}
          >
            <div style={{ fontFamily: condensed, fontSize: narrow ? 15.5 : 17, fontWeight: 800, letterSpacing: '0.03em', textTransform: 'uppercase', lineHeight: 1.25, color: RR.ink }}>
              {t('the drawer fills itself')}
            </div>
            <p style={{ margin: '9px 0 0', fontSize: narrow ? 13.5 : 14, lineHeight: 1.68, color: 'rgba(18,19,15,0.76)', maxWidth: '48ch' }}>
              {t('Saved invoices appear here. A POD on a job stays separate until you attach it to the invoice. The connection checks above show the recorded gaps.')}
            </p>
            <Link
              to="/roadrunner/book?new=1"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                marginTop: 15,
                fontFamily: condensed,
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#FFF0C9',
                background: RR.cab,
                border: '1px solid rgba(233,220,192,0.24)',
                borderRadius: 3,
                padding: '11px 18px',
                textDecoration: 'none',
                boxShadow: '0 12px 26px -16px rgba(11,9,16,0.85)',
              }}
            >
              {t('make the first ticket')} <span aria-hidden="true">→</span>
            </Link>
          </div>
        ) : shown.length === 0 ? (
          <div style={{ fontSize: 13, color: RR.muted, fontFamily: condensed, lineHeight: 1.5, padding: '8px 0' }}>
            {t('Nothing in the drawer matches that.')}
          </div>
        ) : (
          <div style={{ borderTop: `1px solid ${RR.hair}` }}>
            {shown.map((invoice) => (
              <ArchiveRecord
                key={invoice.id}
                invoice={invoice}
                revisions={byInvoice.get(invoice.id) || []}
                drivers={driverByJobNo}
                narrow={narrow}
              />
            ))}
          </div>
        )}

        <details className="rr-paper-crossing">
          <summary>{t('Crossing papers')}</summary>
          <CrossingLamps reload={reload} />
        </details>
        <BookBackup onRestored={() => setReload((n) => n + 1)} />

        {/* The other end of the drawer: what drivers sent in from their own phones. Only
            drawn for the keeper, because the table behind it is his alone. */}
        {keeper ? (
          <Link
            to="/roadrunner/cases"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              marginTop: 22,
              fontFamily: condensed,
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: RR.ink,
              borderBottom: `2px solid ${RR.birdEmber}`,
              paddingBottom: 4,
              textDecoration: 'none',
            }}
          >
            {t('what drivers sent in')} <span aria-hidden="true">→</span>
          </Link>
        ) : null}
      </div>
    </div>
  );
}