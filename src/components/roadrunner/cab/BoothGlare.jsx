import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import QRCode from 'qrcode';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';
import { mono, condensed } from '@/components/roadrunner/roadrunnerUi';

// ── THE ONE SCREEN IN THIS PRODUCT THAT IS PURE WHITE ────────────────────────
// A port's optical reader is built to read ink on paper. A dark cab, however handsome, is a
// phone held up at a scanner that cannot see it, and the man then gets asked to step out of the
// queue and read the number out while the wagon blocks a lane.
//
// So this card does not wear the cab. It is white ground, black bars, the number at the top in
// the machine's own hand, and nothing else at all — and it says out loud that the phone's
// brightness is the driver's to turn up, because no page is allowed to turn it up for him and a
// screen that claimed to would be lying at the exact moment he is relying on it.
//
// The square is a copy of the same string, not the customs system's own barcode. It is honest
// about that, in small type, because a man who believes he is holding the official barcode and
// is not will lose his place for nothing.
export default function BoothGlare({ label, value, onChange, onClose }) {
  const [qr, setQr] = useState('');
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const [copied, setCopied] = useState(false);
  const holder = useRef(null);
  const lock = useRef(null);

  useBodyScrollLock(true);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  // ── THE SCREEN STAYS AWAKE, AND ASKS FOR THE WHOLE GLASS ──
  // A booth queue is five minutes and a phone that dims at thirty seconds is a phone that has to
  // be woken with a thumb while a clerk waits. Both requests are best-effort: a browser that
  // refuses leaves a page that still works, so nothing here is allowed to throw into the render.
  useEffect(() => {
    let live = true;
    // Every one of these is a request a browser is allowed to refuse, and several of them do not
    // return a promise at all on older phones. Nothing here is allowed to throw into the render:
    // a card that fails to go full screen must still show the number.
    const asked = () => {
      try {
        const request = holder.current?.requestFullscreen?.();
        if (request?.catch) request.catch(() => {});
      } catch {
        /* Full screen is refused. The number is still on the glass. */
      }
    };
    asked();
    try {
      const asked = navigator.wakeLock?.request('screen');
      if (asked?.then) {
        asked
          .then((held) => {
            if (live) lock.current = held;
            else held?.release?.();
          })
          .catch(() => {});
      }
    } catch {
      /* No wake lock. The phone dims; the number stays. */
    }
    return () => {
      live = false;
      try {
        const released = lock.current?.release?.();
        if (released?.catch) released.catch(() => {});
      } catch {
        /* Already gone. */
      }
      try {
        if (document.fullscreenElement) {
          const left = document.exitFullscreen?.();
          if (left?.catch) left.catch(() => {});
        }
      } catch {
        /* Already out. */
      }
    };
  }, []);

  useEffect(() => {
    let live = true;
    setQr('');
    QRCode.toDataURL(value, {
      errorCorrectionLevel: 'M',
      margin: 2,
      width: 900,
      color: { dark: '#000000ff', light: '#ffffffff' },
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

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const copy = () => {
    navigator.clipboard?.writeText(value)?.then(
      () => setCopied(true),
      () => setCopied(false)
    );
  };

  const commit = () => {
    setEditing(false);
    const next = String(draft || '').trim();
    if (next && next !== value && onChange) onChange(next);
  };

  const size = value.length > 14 ? 'clamp(1rem, 5vw, 2rem)' : 'clamp(1.4rem, 8vw, 3rem)';

  return createPortal(
    <div
      ref={holder}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 120,
        background: '#FFFFFF',
        color: '#000000',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        padding: 'calc(10px + env(safe-area-inset-top)) 14px calc(14px + env(safe-area-inset-bottom))',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <span style={{ fontFamily: mono, fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
          {label}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="close"
          style={{
            minWidth: 48,
            minHeight: 44,
            border: '2px solid #000',
            background: '#fff',
            color: '#000',
            fontSize: 20,
            lineHeight: 1,
            cursor: 'pointer',
          }}
        >
          ×
        </button>
      </div>

      {editing ? (
        <div style={{ display: 'grid', gap: 8, margin: '14px 0' }}>
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            autoCapitalize="characters"
            autoCorrect="off"
            spellCheck={false}
            inputMode="text"
            style={{
              width: '100%',
              fontFamily: mono,
              fontSize: 18,
              letterSpacing: '0.08em',
              padding: '12px 10px',
              border: '2px solid #000',
              background: '#fff',
              color: '#000',
            }}
          />
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              onClick={commit}
              style={{
                flex: 1,
                minHeight: 48,
                border: '2px solid #000',
                background: '#000',
                color: '#fff',
                fontFamily: condensed,
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              use this one
            </button>
            <button
              type="button"
              onClick={() => {
                setDraft(value);
                setEditing(false);
              }}
              style={{
                minHeight: 48,
                padding: '0 14px',
                border: '2px solid #000',
                background: '#fff',
                color: '#000',
                fontFamily: condensed,
                fontSize: 15,
                fontWeight: 800,
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              keep
            </button>
          </div>
        </div>
      ) : (
        <div
          style={{
            fontFamily: mono,
            fontSize: size,
            fontWeight: 700,
            letterSpacing: '0.06em',
            lineHeight: 1.1,
            textAlign: 'center',
            wordBreak: 'break-all',
            margin: '14px 0 10px',
          }}
        >
          {value}
        </div>
      )}

      <div style={{ flex: 1, minHeight: 0, display: 'grid', placeItems: 'center', padding: '4px 0' }}>
        {qr ? (
          <img
            src={qr}
            alt={label}
            style={{ width: '100%', maxWidth: 420, height: 'auto', imageRendering: 'pixelated' }}
          />
        ) : (
          <span style={{ fontFamily: mono, fontSize: 11, letterSpacing: '0.1em', color: '#444' }}>
            making the square…
          </span>
        )}
      </div>

      <p style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.06em', lineHeight: 1.6, color: '#333', margin: '6px 0 8px', textAlign: 'center' }}>
        white ground on purpose — a scanner reads ink, not a dark screen. turn the phone&rsquo;s own
        brightness up; no page is allowed to do that for you. the square is a copy of the number,
        not the customs system&rsquo;s own barcode.
      </p>

      <div style={{ display: 'flex', gap: 8 }}>
        <button
          type="button"
          onClick={copy}
          style={{
            flex: 1,
            minHeight: 50,
            border: '2px solid #000',
            background: '#fff',
            color: '#000',
            fontFamily: condensed,
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            cursor: 'pointer',
          }}
        >
          {copied ? 'copied' : 'copy the number'}
        </button>
        {onChange ? (
          <button
            type="button"
            onClick={() => setEditing(true)}
            style={{
              flex: 1,
              minHeight: 50,
              border: '2px solid #000',
              background: '#fff',
              color: '#000',
              fontFamily: condensed,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            it was replaced
          </button>
        ) : null}
      </div>
    </div>,
    document.body
  );
}