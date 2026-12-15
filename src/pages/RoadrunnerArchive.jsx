import React, { useEffect, useMemo, useState } from 'react';
import { book } from '@/components/roadrunner/bookStore';
import { ArchiveMark } from '@/components/roadrunner/RoadrunnerMarks';
import ArchiveRecord from '@/components/roadrunner/ArchiveRecord';
import BookBackup from '@/components/roadrunner/BookBackup';
import useNarrow from '@/components/roadrunner/useNarrow';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed, field, mono } from '@/components/roadrunner/roadrunnerUi';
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
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  // A book put back from a file has to appear in the drawer without a reload, so the read
  // runs again when the restore says it has finished.
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const load = async () => {
      const [inv, rev] = await Promise.all([
        book.RoadrunnerInvoice.list({ sort: '-created_date', limit: 200 }),
        book.RoadrunnerRevision.list({ sort: '-saved_on', limit: 500 }),
      ]);
      setInvoices(Array.isArray(inv) ? inv : inv.items || []);
      setRevisions(Array.isArray(rev) ? rev : rev.items || []);
    };
    load().finally(() => setLoading(false));
  }, [reload]);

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
    { key: t('tickets'), value: invoices.length, tone: RR.amber },
    { key: t('papers'), value: papers, tone: RR.signBlueLit },
    { key: t('versions'), value: revisions.length, tone: '#5FB894' },
  ];

  return (
    <div style={{ padding: narrow ? '16px 14px 40px' : '26px 18px 34px', color: RR.bone }}>
      <div style={{ maxWidth: 1160, margin: '0 auto' }}>
        <div style={{ display: 'flex', gap: narrow ? 11 : 13, marginBottom: narrow ? 18 : 24 }}>
          <div
            aria-hidden
            style={{ width: 3, flexShrink: 0, borderRadius: 2, background: RR.neon, boxShadow: `0 0 10px ${RR.glow}, 0 0 24px ${RR.glowWide}` }}
          />
          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <ArchiveMark size={narrow ? 17 : 20} tone={RR.amberDim} />
              <span style={{ fontFamily: condensed, fontSize: narrow ? 20 : 24, fontWeight: 800, letterSpacing: '0.02em', lineHeight: 1.1, textTransform: 'uppercase' }}>
                {t('everything you have kept')}
              </span>
            </div>
            <div style={{ fontSize: 13, lineHeight: 1.55, color: RR.dim, marginTop: 7, maxWidth: '48ch' }}>
              {t('Every ticket, every paper, every version, exactly as it stood. Nothing is tidied up and nothing is thrown away.')}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: narrow ? 18 : 30, marginBottom: 18 }}>
          {figures.map((figure) => (
            <div key={figure.key}>
              <div style={{ fontFamily: mono, fontSize: narrow ? 19 : 22, fontWeight: 800, letterSpacing: '-0.02em', color: figure.tone }}>
                {figure.value}
              </div>
              <div style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.faint, marginTop: 3 }}>
                {figure.key}
              </div>
            </div>
          ))}
        </div>

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('a job number, a customer, what was on the load')}
          aria-label={t('Search the archive')}
          style={{ ...field, marginBottom: 18 }}
        />

        <BookBackup onRestored={() => setReload((n) => n + 1)} />

        {loading ? (
          <div style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.faint, padding: '40px 0' }}>
            {t('opening the drawer…')}
          </div>
        ) : shown.length === 0 ? (
          <div style={{ fontSize: 13, color: RR.faint, fontFamily: condensed, lineHeight: 1.5, padding: '8px 0' }}>
            {invoices.length === 0
              ? t('Nothing in the drawer yet. Every ticket you save is kept here with its papers.')
              : t('Nothing in the drawer matches that.')}
          </div>
        ) : (
          <div style={{ borderTop: `1px solid ${RR.steel}` }}>
            {shown.map((invoice) => (
              <ArchiveRecord
                key={invoice.id}
                invoice={invoice}
                revisions={byInvoice.get(invoice.id) || []}
                narrow={narrow}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}