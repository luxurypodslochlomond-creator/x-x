import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { RR } from './roadrunnerBrand';
import { condensed, mono } from './roadrunnerUi';
import { money } from './invoiceTotals';
import { dateOf } from './InvoiceSheet';
import PaperViewer from './PaperViewer';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

const statusTone = { draft: '#6E6884', sent: '#4E8FD8', paid: '#5FB894' };

// The label ink of a page printed on the record's paper: umber, which is the only one of
// the book's inks that can be read at nine pixels on a warm sheet.
const labelInk = '#8C5A1E';
const bodyInk = 'rgba(18,19,15,0.78)';

const stamp = (when) => {
  if (!when) return '';
  const date = new Date(when);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString('en-GB', { day: 'numeric', month: 'short', year: '2-digit', hour: '2-digit', minute: '2-digit' });
};

// ── ONE RECORD IN THE DRAWER ──────────────────────────────────────────────────
// Closed, it says the four things somebody asking a question needs: which ticket, who
// owes it, when it went out, and what is kept with it. Opened, it shows the papers and
// every version the ticket has ever had — because the point of keeping them is that
// somebody can be shown them, not that they exist.
//
// Nothing here can be edited. An archive you can change is not an archive.
//
// ── AND IT IS PRINTED ON PAPER NOW ────────────────────────────────────────────
// This record used to be bone type on a dark cab, because the drawer stood on a dark
// slab like the book. The drawer is not the book: it is a page you read, and Brian said
// so — "papers... feel like going to another website". So the drawer stands on the yard's
// own paper and the record is set in the paper's inks. Nothing about it moved; only the
// ground under it changed.
export default function ArchiveRecord({ invoice, revisions, narrow, drivers }) {
  const { t } = useRoadrunnerLanguage();
  const [open, setOpen] = useState(false);
  const [viewing, setViewing] = useState(null);

  const papers = invoice.documents || [];
  const jobs = invoice.jobs || [];
  const kept = revisions || [];

  // The drawer shows the paper itself rather than sending it to a second tab — which on a
  // phone is either blocked outright or opens somewhere he then has to go and find.
  const openPaper = (doc) => setViewing(doc);

  const keepLine = [
    papers.length ? t(papers.length === 1 ? '1 paper' : '{n} papers', { n: papers.length }) : null,
    kept.length ? t(kept.length === 1 ? '1 version kept' : '{n} versions kept', { n: kept.length }) : null,
  ].filter(Boolean).join(' · ');

  return (
    <div style={{ borderBottom: `1px solid ${RR.hair}` }}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: narrow ? '14px 0' : '15px 0',
          background: 'transparent',
          border: 'none',
          color: RR.ink,
          textAlign: 'left',
          cursor: 'pointer',
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'wrap' }}>
            <span style={{ fontFamily: mono, fontWeight: 800, fontSize: 13, color: RR.birdEmber }}>
              {invoice.invoice_number}
            </span>
            <span
              className="rr-archive-state"
              style={{
                fontFamily: mono,
                fontSize: 11,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: RR.cab,
                background: statusTone[invoice.status] || statusTone.draft,
                borderRadius: 2,
                padding: '3px 7px',
              }}
            >
              {t(invoice.status || 'draft')}
            </span>
          </div>
          <div style={{ fontSize: narrow ? 15 : 14.5, marginTop: 5, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {invoice.customer_name || t('No customer yet')}
          </div>
          <div style={{ fontSize: 10.5, color: RR.muted, marginTop: 4, fontFamily: mono, letterSpacing: '0.05em' }}>
            {[dateOf(invoice.issued_on), keepLine].filter(Boolean).join(' · ')}
          </div>
        </div>

        <span style={{ fontFamily: mono, fontSize: narrow ? 17 : 16, fontWeight: 800, letterSpacing: '-0.02em', flexShrink: 0 }}>
          {money(invoice.total)}
        </span>
        <ChevronDown
          size={16}
          color={RR.muted}
          style={{ flexShrink: 0, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 140ms' }}
        />
      </button>

      {open ? (
        <div style={{ paddingBottom: 16 }}>
          <Link to={`/roadrunner/book?invoice=${encodeURIComponent(invoice.id)}`} style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, marginBottom: 10, color: RR.birdEmber, fontSize: 13, fontWeight: 700 }}>
            {t('open this invoice')} →
          </Link>
          {jobs.length ? (
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: labelInk, marginBottom: 7 }}>
                {t('the work')}
              </div>
              {jobs.map((job, index) => (
                <div key={index} style={{ display: 'flex', gap: 10, fontSize: 12.5, lineHeight: 1.5, color: bodyInk, padding: '3px 0' }}>
                  <span style={{ fontFamily: mono, fontSize: 10, color: RR.muted, flexShrink: 0, minWidth: 62 }}>
                    {job.date || '—'}
                  </span>
                  <span style={{ minWidth: 0 }}>
                    {job.job_no ? <span style={{ color: RR.ink, fontWeight: 600 }}>{job.job_no} · </span> : null}
                    {job.description || t('no description')}
                    {job.goods ? <span style={{ display: 'block', fontSize: 11, color: RR.muted, fontFamily: condensed }}>{job.goods}</span> : null}
                    {/* The hand that drove it, read off the sheet by job number. A paper that
                        cannot name its driver is a paper somebody has to be rung up about. */}
                    {drivers?.get(job.source_job_id || `no:${String(job.job_no || '').trim()}`) ? (
                      <span style={{ display: 'block', fontSize: 10.5, color: RR.muted, fontFamily: mono, letterSpacing: '0.06em' }}>
                        {t('driven by')} {drivers.get(job.source_job_id || `no:${String(job.job_no || '').trim()}`)}
                      </span>
                    ) : null}
                  </span>
                </div>
              ))}
            </div>
          ) : null}

          <div style={{ marginBottom: kept.length ? 14 : 0 }}>
            <div style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: labelInk, marginBottom: 7 }}>
              {t('the papers')}
            </div>
            {papers.length === 0 ? (
              <div style={{ fontSize: 12.5, color: RR.muted, fontFamily: condensed }}>
                {t('No papers kept with this one.')}
              </div>
            ) : (
              papers.map((doc, index) => (
                <button
                  key={doc.file_uri || index}
                  type="button"
                  onClick={() => openPaper(doc)}
                  style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', background: 'transparent', border: 'none', padding: '4px 0', cursor: 'pointer', color: RR.ink, textAlign: 'left' }}
                >
                  <span style={{ fontFamily: mono, fontSize: 11, color: labelInk, flexShrink: 0 }}>↗</span>
                  <span style={{ fontSize: 12.5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{doc.name}</span>
                  <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: RR.muted, marginLeft: 'auto', flexShrink: 0 }}>
                    {t('open')}
                  </span>
                </button>
              ))
            )}
          </div>

          {kept.length ? (
            <div>
              <div style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: labelInk, marginBottom: 7 }}>
                {t('every version it has had')}
              </div>
              {kept.map((version) => (
                <div key={version.id} style={{ display: 'flex', gap: 10, alignItems: 'baseline', padding: '4px 0', fontSize: 12, color: bodyInk }}>
                  <span style={{ fontFamily: mono, fontSize: 10, color: RR.muted, flexShrink: 0, minWidth: 96 }}>
                    {stamp(version.saved_on)}
                  </span>
                  <span style={{ fontFamily: mono, fontSize: 12, color: RR.ink, flexShrink: 0 }}>{money(version.total)}</span>
                  {version.change_note ? (
                    <span style={{ fontSize: 11.5, color: RR.muted, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis' }}>{version.change_note}</span>
                  ) : null}
                </div>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}

      {viewing ? (
        <PaperViewer doc={viewing} invoice={invoice} onClose={() => setViewing(null)} />
      ) : null}
    </div>
  );
}