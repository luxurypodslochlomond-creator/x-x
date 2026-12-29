import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { X, RotateCw, ZoomIn, ZoomOut, ExternalLink } from 'lucide-react';
import { RR } from './roadrunnerBrand';
import { condensed, mono } from './roadrunnerUi';
import { paperKind } from './papers';
import RoadrunnerWorking from './RoadrunnerWorking';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── A PAPER, HELD UP TO THE LIGHT ─────────────────────────────────────────────
// The papers used to open in a second tab. On a phone at a gate that is the worst place
// for them: the tab is often blocked outright, and when it is not, a photograph of a
// docket arrives at whatever size the browser decides, sideways, with nothing on the
// screen saying which ticket it belongs to. So a man tapping a POD got either nothing at
// all or a picture he had to pinch and squint at, and went back to the drawer to hunt.
//
// This is the same paper, held up in the cab: the whole sheet, uncropped, on the dark
// ground, with the ticket it belongs to printed above it and the load it proves named
// underneath. Turn it if the camera was sideways, take it bigger and drag about in it, or
// open the original file if he wants it in his own hands. Nothing here is a new tab and
// nothing here can be blocked.
const IMAGE = /\.(png|jpe?g|webp|gif|bmp)$/i;

const shortDate = (iso) => {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};

const control = (lit) => ({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 6,
  height: 34,
  padding: '0 11px',
  background: lit ? RR.amber : 'rgba(239,231,214,0.08)',
  color: lit ? RR.cab : RR.bone,
  border: 'none',
  borderRadius: 2,
  fontFamily: mono,
  fontSize: 9.5,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  fontWeight: 700,
  cursor: 'pointer',
  flexShrink: 0,
});

export default function PaperViewer({ doc, invoice, onClose }) {
  const { t } = useRoadrunnerLanguage();
  const [url, setUrl] = useState('');
  const [failed, setFailed] = useState(false);
  const [turned, setTurned] = useState(false);
  const [bigger, setBigger] = useState(false);
  const isImage = IMAGE.test(doc?.name || '');

  useEffect(() => {
    let alive = true;
    setUrl('');
    setFailed(false);
    base44.integrations.Core.CreateFileSignedUrl({ file_uri: doc.file_uri, expires_in: 3600 })
      .then(({ signed_url }) => {
        if (!signed_url) throw new Error('The file is not available.');
        if (alive) setUrl(signed_url);
      })
      .catch(() => {
        if (alive) setFailed(true);
      });
    return () => {
      alive = false;
    };
  }, [doc?.file_uri]);

  // The page behind stays where it was, so closing the paper puts him back on the ticket
  // rather than at the top of the book.
  useEffect(() => {
    const was = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const escape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', escape);
    return () => {
      document.body.style.overflow = was;
      window.removeEventListener('keydown', escape);
    };
  }, [onClose]);

  const facts = [
    shortDate(doc?.added_on),
    doc?.job_no ? `${t('load')} ${doc.job_no}` : null,
    invoice?.invoice_number,
    invoice?.customer_name,
  ].filter(Boolean).join(' · ');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${paperKind(doc)} — ${doc?.name || ''}`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 400,
        display: 'flex',
        flexDirection: 'column',
        background: RR.cab,
        paddingTop: 'env(safe-area-inset-top)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '12px 13px 10px' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: RR.amber, fontWeight: 700 }}>
            {t(paperKind(doc))}
          </div>
          <div style={{ fontFamily: condensed, fontSize: 16, fontWeight: 800, letterSpacing: '0.04em', color: RR.bone, marginTop: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {doc?.name}
          </div>
          {facts ? (
            <div style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(239,231,214,0.55)', marginTop: 5 }}>
              {facts}
            </div>
          ) : null}
        </div>
        <button type="button" onClick={onClose} title={t('Close')} aria-label={t('Close')} style={{ ...control(false), width: 34, padding: 0 }}>
          <X size={15} />
        </button>
      </div>

      <div style={{ display: 'flex', gap: 7, padding: '0 13px 11px', overflowX: 'auto' }}>
        {isImage && url ? (
          <>
            <button type="button" onClick={() => setTurned(!turned)} style={control(turned)}>
              <RotateCw size={13} /> {t('turn it')}
            </button>
            <button type="button" onClick={() => setBigger(!bigger)} style={control(bigger)}>
              {bigger ? <ZoomOut size={13} /> : <ZoomIn size={13} />} {bigger ? t('smaller') : t('zoom')}
            </button>
          </>
        ) : null}
        {url ? (
          <a href={url} target="_blank" rel="noreferrer" style={{ ...control(false), textDecoration: 'none' }}>
            <ExternalLink size={13} /> {t('open the original')}
          </a>
        ) : null}
      </div>

      <div style={{ flex: 1, minHeight: 0, overflow: 'auto', WebkitOverflowScrolling: 'touch', padding: '0 13px 16px' }}>
        {failed ? (
          <div style={{ fontFamily: condensed, fontSize: 13.5, color: RR.bone, lineHeight: 1.5 }}>{t('that paper would not open')}</div>
        ) : !url ? (
          // The book's own lit plate, not a grey line: a man waiting on a paper has to be
          // able to tell it is coming rather than gone. Same lamp as every other wait in
          // the book, so this one looks like the book and not like a browser.
          <RoadrunnerWorking line={t('fetching the paper…')} note={t('out of the safe, and onto the screen')} />
        ) : isImage ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100%' }}>
            <img
              src={url}
              alt={doc.name}
              onError={() => setFailed(true)}
              onClick={() => setBigger(!bigger)}
              style={{
                display: 'block',
                width: bigger ? '220%' : 'auto',
                maxWidth: bigger ? 'none' : '100%',
                maxHeight: bigger ? 'none' : '100%',
                background: '#FFFFFF',
                border: `5px solid ${RR.bone}`,
                boxShadow: '0 2px 0 rgba(0,0,0,0.6), 0 22px 44px rgba(0,0,0,0.55)',
                transform: turned ? 'rotate(90deg)' : 'none',
                cursor: bigger ? 'zoom-out' : 'zoom-in',
              }}
            />
          </div>
        ) : (
          <iframe src={url} title={doc.name} style={{ width: '100%', height: '100%', minHeight: 420, border: 0, background: '#FFFFFF' }} />
        )}
      </div>
    </div>
  );
}