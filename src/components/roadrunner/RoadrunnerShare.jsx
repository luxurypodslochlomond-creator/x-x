import React, { useEffect, useRef, useState } from 'react';
import { X, Check } from 'lucide-react';
import SignButton from './SignButton';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { mono, label } from './roadrunnerUi';
import { drawRoadrunnerCard, SHARE_TEXT } from './roadrunnerShareCard';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import drawPaintedRoadrunnerCard from '@/components/roadrunner/paintedRoadrunnerCard';

// ── THE CARD, ON THE SCREEN BEFORE IT LEAVES ─────────────────────────────────
// You see exactly the picture you are about to send, at the size it will be looked
// at, and then one of two things happens: it goes into the phone's own share sheet
// with WhatsApp, Messages and the rest sitting behind it, or it is saved to the
// camera roll. No upload, no link, no account, no tracking pixel — the picture is
// drawn on the device and handed straight to whatever the driver picks.
export default function RoadrunnerShare({ open, onClose, painted = false }) {
  const { t } = useRoadrunnerLanguage();
  const canvasRef = useRef(null);
  const [image, setImage] = useState('');
  const [copied, setCopied] = useState(false);
  const [cardError, setCardError] = useState(false);

  useEffect(() => {
    if (!open) return;
    let active = true;
    canvasRef.current = null;
    setImage('');
    setCardError(false);
    const drawing = painted ? drawPaintedRoadrunnerCard(t) : Promise.resolve(drawRoadrunnerCard());
    drawing.then((canvas) => {
      if (!active) return;
      const url = canvas.toDataURL('image/png');
      canvasRef.current = canvas;
      setImage(url);
    }).catch(() => { if (active) setCardError(true); });
    return () => { active = false; };
  }, [open, painted]);

  if (!open) return null;

  const save = () => {
    if (!image) return;
    const a = document.createElement('a');
    a.href = image;
    a.download = 'roadrunner.png';
    a.click();
  };

  const share = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    const file = new File([blob], 'roadrunner.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], text: t(SHARE_TEXT) });
      } catch (error) {
        // Backing out of the share sheet is not a failure — it is a decision.
        if (error?.name !== 'AbortError') throw error;
      }
      return;
    }
    save();
  };

  const copy = async () => {
    await navigator.clipboard.writeText(t(SHARE_TEXT));
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className={painted ? 'rr-painted-share' : undefined}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 90,
        background: 'rgba(6,5,10,0.95)',
        overflowY: 'auto',
        WebkitOverflowScrolling: 'touch',
        padding: '14px 14px calc(26px + env(safe-area-inset-bottom))',
      }}
    >
      <div className={`rrf-share-surface${painted ? ' rr-painted-share-sheet' : ''}`} style={{ maxWidth: 460, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <span style={label}>{t('the card')}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('Close')}
            style={{ background: 'transparent', border: 'none', color: RR.faint, cursor: 'pointer', padding: 6, lineHeight: 0 }}
          >
            <X size={19} />
          </button>
        </div>

        {image ? (
          <img
            src={image}
            alt={t('Roadrunner share card')}
            style={{ width: '100%', display: 'block', border: `1px solid ${RR.steel}` }}
          />
        ) : (
          <div role="status" className={painted ? 'rr-painted-share-loading' : undefined} style={{ ...label, padding: '56px 0' }}>{t(cardError ? 'The card could not load. Close it and try again.' : 'making the card…')}</div>
        )}

        <div className={painted ? 'rr-painted-share-controls' : undefined} style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          <SignButton disabled={!image} tone="lit" onClick={share} style={{ flex: 1, justifyContent: 'center', padding: '13px 10px' }}>
            {t('Share')}
          </SignButton>
          <SignButton disabled={!image} tone="plate" onClick={save} style={{ flex: 1, justifyContent: 'center', padding: '13px 10px' }}>
            {t('Save image')}
          </SignButton>
        </div>

        <button
          type="button"
          onClick={copy}
          style={{
            marginTop: 14,
            width: '100%',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 7,
            padding: '8px 0',
            fontFamily: mono,
            fontSize: 10,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: copied ? RR.signal : RR.faint,
          }}
        >
          {copied ? <Check size={13} /> : null}
          {t(copied ? 'words copied' : 'copy the words')}
        </button>
      </div>
    </div>
  );
}