import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import QRCode from 'qrcode';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── ONE NUMBER, THE SIZE OF A WINDOW ─────────────────────────────────────────
// This is the screen a man holds up at a booth at four in the morning with the window open and
// a queue behind him. Everything about it is decided by that moment and not by how it looks in
// a screenshot:
//
//   The ground is the cab's own black, so the phone is not a light bulb in the driver's face
//   and the paper-coloured figures are the brightest thing on the glass. Nothing on this screen
//   is decorative, because a man reading it has one hand free.
//
//   The figures are set in the fixed-width hand and sized from the length of the string, so an
//   eighteen-character MRN shrinks to fit instead of wrapping into two lines a clerk has to
//   join back up.
//
//   The square underneath is the same string, not a link to anything: a booth that reads a
//   square reads this, and one that reads a number gets it off the top. It is honest about
//   being a copy of the number rather than pretending to be the official barcode printed by
//   the customs system — a man who believes he is holding the real barcode and is not would
//   lose his place in the queue for nothing.
export default function BoothCard({ label, value, onClose }) {
  const { t } = useRoadrunnerLanguage();
  const [qr, setQr] = useState('');
  const [copied, setCopied] = useState(false);

  useBodyScrollLock(true);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    let live = true;
    setQr('');
    QRCode.toDataURL(value, {
      errorCorrectionLevel: 'M',
      margin: 0,
      width: 720,
      color: { dark: '#141210ff', light: '#f4efe4ff' },
    })
      .then((data) => {
        if (live) setQr(data);
      })
      .catch(() => {
        if (live) setQr('');
      });
    return () => {
      live = false;
    };
  }, [value]);

  const copy = () => {
    navigator.clipboard?.writeText(value)?.then(
      () => setCopied(true),
      () => setCopied(false)
    );
  };

  const size = value.length > 14 ? 'clamp(1.05rem, 5.2vw, 2.1rem)' : 'clamp(1.5rem, 8.6vw, 3.2rem)';

  // Mounted on the body rather than inside the sheet: a card that is fixed to the viewport is
  // only fixed to the viewport until some ancestor has a transform on it, and the sheet is a
  // long page of blocks. A portal takes the question away instead of answering it per page.
  return createPortal(
    <div className="rr-booth-view" role="dialog" aria-modal="true" aria-label={label}>
      <div className="rr-booth-view-top">
        <span className="rr-booth-view-label">{label}</span>
        <button type="button" className="rr-booth-view-close" onClick={onClose} aria-label={t('close')}>
          ×
        </button>
      </div>

      <div className="rr-booth-view-code" style={{ fontSize: size }}>
        {value}
      </div>

      <div className="rr-booth-view-square">
        {qr ? <img src={qr} alt={label} /> : null}
      </div>

      <p className="rr-booth-view-note">
        {t('hold it up to the lens — the number at the top is what a clerk types.')}
      </p>

      <button type="button" className="rr-booth-view-copy" onClick={copy}>
        {copied ? t('copied') : t('copy the number')}
      </button>
    </div>,
    document.body
  );
}