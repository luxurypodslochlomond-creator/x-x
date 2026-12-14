import React, { useEffect, useState } from 'react';
import { RR } from './roadrunnerBrand';
import { condensed, mono } from './roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

const MANIFEST = '/api/functions/serveRoadrunnerManifest';
const ICON = '/api/functions/serveRoadrunnerIcon?size=180';
const WORKER = '/api/functions/serveRoadrunnerServiceWorker';
const DISMISSED = 'roadrunner:install-dismissed';

const isStandalone = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true);

// ── THE BOOK, ON THE PHONE, AS AN APP ─────────────────────────────────────────
// A haulier does not open a website to price a week's loads. He opens an app, and if it
// is not on the home screen beside the fuel card and the tacho then it is not a thing he
// uses. So Roadrunner carries its own manifest, its own amber icon and its own offline
// shell: tap it and the book opens full screen with no address bar, which is the whole
// difference between a tool and a web page.
//
// ── WHY THIS IS A GANTRY AND NOT A BANNER ────────────────────────────────────
// The first pass was a tinted strip with a rounded button, a download arrow and an X —
// which is every app's install banner, and looks like software asking for a favour. This
// book is not software asking; it is a sign at the side of the road. So the message is a
// green primary-route plate hung off a steel beam on two straps, the destination is where
// it goes, the figure on the right is how far away it is, and the thing you press is a
// plate you fit, not a button you tap. Nothing here is borrowed from an icon set.
export default function RoadrunnerInstall() {
  const { t } = useRoadrunnerLanguage();
  const [prompt, setPrompt] = useState(null);
  const [installed, setInstalled] = useState(isStandalone);
  const [dismissed, setDismissed] = useState(() => {
    try {
      return localStorage.getItem(DISMISSED) === '1';
    } catch {
      return false;
    }
  });
  const [ios, setIos] = useState(false);

  useEffect(() => {
    const head = document.head;

    let manifest = head.querySelector('link[rel="manifest"]');
    const hadManifest = Boolean(manifest);
    if (!manifest) {
      manifest = document.createElement('link');
      manifest.rel = 'manifest';
      head.appendChild(manifest);
    }
    const oldManifest = manifest.getAttribute('href');
    manifest.setAttribute('href', MANIFEST);

    const put = (selector, tag, attrs) => {
      let el = head.querySelector(selector);
      if (!el) {
        el = document.createElement(tag);
        head.appendChild(el);
      }
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
      return el;
    };

    const theme = put('meta[name="theme-color"]', 'meta', { name: 'theme-color', content: RR.cab });
    const oldTheme = theme.getAttribute('content');
    theme.setAttribute('content', RR.cab);

    put('meta[name="apple-mobile-web-app-capable"]', 'meta', { name: 'apple-mobile-web-app-capable', content: 'yes' });
    put('meta[name="apple-mobile-web-app-status-bar-style"]', 'meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' });
    put('meta[name="apple-mobile-web-app-title"]', 'meta', { name: 'apple-mobile-web-app-title', content: 'Roadrunner' });
    put('link[rel="apple-touch-icon"]', 'link', { rel: 'apple-touch-icon', href: ICON });

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register(WORKER, { scope: '/' }).catch(() => {
        // a worker that will not register is a phone that will not install this,
        // not a book that will not open — the page carries on either way
      });
    }

    const onPrompt = (e) => {
      e.preventDefault();
      setPrompt(e);
    };
    const onInstalled = () => setInstalled(true);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);

    // iPhone has no install event: the only way in is the Share sheet, so it gets told
    // that in words rather than shown a plate that cannot work.
    setIos(/iphone|ipad|ipod/i.test(navigator.userAgent) && !isStandalone());

    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
      if (hadManifest && oldManifest) manifest.setAttribute('href', oldManifest);
      else manifest.remove();
      if (oldTheme) theme.setAttribute('content', oldTheme);
    };
  }, []);

  const hide = () => {
    setDismissed(true);
    try {
      localStorage.setItem(DISMISSED, '1');
    } catch {
      // a phone that will not remember the answer simply asks again
    }
  };

  const install = async () => {
    if (!prompt) return;
    prompt.prompt();
    const choice = await prompt.userChoice;
    if (choice?.outcome === 'accepted') setInstalled(true);
    setPrompt(null);
  };

  if (installed || dismissed) return null;
  if (!prompt && !ios) return null;

  return (
    <div style={{ background: RR.cab }}>
      {/* the beam the sign hangs off — steel, riveted at both ends */}
      <div
        style={{
          position: 'relative',
          height: 7,
          background: 'linear-gradient(#454E5A, #22262C 60%, #14171B)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.16)',
        }}
      >
        <Rivet style={{ left: 11 }} />
        <Rivet style={{ left: 25 }} />
        <Rivet style={{ right: 11 }} />
        <Rivet style={{ right: 25 }} />
      </div>

      <div style={{ padding: '0 13px 13px' }}>
        {/* the two straps it hangs on */}
        <div style={{ display: 'flex', gap: 44, paddingLeft: 26 }}>
          <Strap />
          <Strap />
        </div>

        {/* ── THE PLATE ── */}
        <div
          style={{
            border: `3px solid ${RR.signWhite}`,
            borderRadius: 5,
            background: RR.signGreen,
            padding: '9px 13px 10px',
            boxShadow: 'inset 0 0 18px rgba(0,0,0,0.34)',
          }}
        >
          <div
            style={{
              fontFamily: mono,
              fontSize: 8,
              letterSpacing: '0.26em',
              textTransform: 'uppercase',
              color: 'rgba(245,242,234,0.72)',
            }}
          >
            roadrunner
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 3 }}>
            <span
              style={{
                fontFamily: condensed,
                fontSize: 19,
                fontWeight: 800,
                letterSpacing: '0.11em',
                textTransform: 'uppercase',
                color: RR.signWhite,
                lineHeight: 1,
                flex: 1,
                minWidth: 0,
              }}
            >
              {t('Home screen')}
            </span>
            <span
              style={{
                fontFamily: condensed,
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: '0.09em',
                color: RR.signWhite,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              {t('1 tap')}
            </span>
          </div>

          <div
            style={{
              marginTop: 6,
              paddingTop: 6,
              borderTop: '1px solid rgba(245,242,234,0.34)',
              fontFamily: mono,
              fontSize: 9,
              letterSpacing: '0.07em',
              lineHeight: 1.5,
              color: 'rgba(245,242,234,0.86)',
            }}
          >
            {t(ios ? 'share → add to home screen' : 'no address bar · opens in a lay-by with no signal')}
          </div>
        </div>

        {/* ── WHAT YOU DO ABOUT IT ── */}
        <div style={{ display: 'flex', alignItems: 'stretch', gap: 9, marginTop: 9 }}>
          {prompt ? (
            <button
              type="button"
              onClick={install}
              style={{
                flex: 1,
                position: 'relative',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 9,
                background: RR.amber,
                color: RR.cab,
                border: 'none',
                borderTop: `1px solid ${RR.neonCore}`,
                borderBottom: '2px solid rgba(0,0,0,0.45)',
                borderRadius: 4,
                padding: '12px 14px',
                fontFamily: condensed,
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              <BoltMark />
              {t('Fit it')}
            </button>
          ) : (
            // On an iPhone there is no plate to press — the way in is the Share sheet,
            // which the sign above has already said. Nothing is repeated here.
            <div style={{ flex: 1 }} />
          )}

          <button
            type="button"
            onClick={hide}
            aria-label={t('Not now')}
            style={{
              background: 'transparent',
              border: 'none',
              padding: '0 4px',
              cursor: 'pointer',
              fontFamily: mono,
              fontSize: 9,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: RR.faint,
              whiteSpace: 'nowrap',
            }}
          >
            {t('not now')}
          </button>
        </div>
      </div>
    </div>
  );
}

// A rivet head, pressed into the beam.
function Rivet({ style }) {
  return (
    <span
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: 2,
        width: 3,
        height: 3,
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.34)',
        boxShadow: '0 1px 0 rgba(0,0,0,0.6)',
        ...style,
      }}
    />
  );
}

// The strap the plate hangs on: one length of steel, lit along its left edge.
function Strap() {
  return (
    <div
      aria-hidden="true"
      style={{
        width: 2,
        height: 13,
        background: `linear-gradient(90deg, ${RR.steel}, #1B1F25)`,
        boxShadow: '1px 0 0 rgba(0,0,0,0.5)',
      }}
    />
  );
}

// Two bolts and a bar — the mark for fitting a part, drawn in the same single weight as
// the rest of the book's marks.
function BoltMark() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={RR.cab} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 4.5h6l1.5 3h-9z" />
      <path d="M12 7.5v12" />
      <path d="M8.5 16h7" />
    </svg>
  );
}