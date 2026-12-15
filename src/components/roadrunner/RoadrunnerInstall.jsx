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
export default function RoadrunnerInstall({ painted = false }) {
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

    const oldTheme = head.querySelector('meta[name="theme-color"]')?.getAttribute('content');
    const themeColor = painted ? `rgb(${window.getComputedStyle(document.documentElement).getPropertyValue('--record-paper').trim()})` : RR.cab;
    const theme = put('meta[name="theme-color"]', 'meta', { name: 'theme-color', content: themeColor });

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
      else theme.remove();
    };
  }, [painted]);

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

  // ── ONE LINE, NOT A GANTRY ───────────────────────────────────────────────────
  // This used to be a whole sign: a steel beam, two straps, a green plate the size of a
  // phone, and a button underneath it — half a screen, above the book, every single time
  // a man opened it. It is a one-line offer, so it is one line now: what it is, how far
  // away it is, and the two things you can say about it. Nothing else.
  return (
    <div className={painted ? 'rrf-native-install' : undefined} style={{ background: RR.cab, borderBottom: `1px solid ${RR.steel}` }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '9px 13px 10px', display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, flex: '1 1 130px', minWidth: 0 }}>
          <BoltMark />
          <span style={{ fontFamily: condensed, fontSize: 13, fontWeight: 800, letterSpacing: '0.09em', textTransform: 'uppercase', color: RR.signWhite, whiteSpace: 'nowrap' }}>
            {t('Home screen')}
          </span>
          <span style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.amber, whiteSpace: 'nowrap' }}>
            {t('1 tap')}
          </span>
        </span>

        {prompt ? (
          <button
            type="button"
            onClick={install}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              background: RR.amber,
              color: RR.cab,
              border: 'none',
              borderTop: `1px solid ${RR.neonCore}`,
              borderBottom: '2px solid rgba(0,0,0,0.45)',
              borderRadius: 3,
              padding: '8px 13px',
              fontFamily: condensed,
              fontSize: 11.5,
              fontWeight: 800,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            {t('Fit it')}
          </button>
        ) : null}

        <button
          type="button"
          onClick={hide}
          aria-label={t('Not now')}
          style={{
            background: 'transparent',
            border: 'none',
            padding: '6px 2px',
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
  );
}

// Two bolts and a bar — the mark for fitting a part, drawn in the same single weight as
// the rest of the book's marks.
function BoltMark() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={RR.amber} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 4.5h6l1.5 3h-9z" />
      <path d="M12 7.5v12" />
      <path d="M8.5 16h7" />
    </svg>
  );
}