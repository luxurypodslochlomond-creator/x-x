import React, { useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';
import { RR } from './roadrunnerBrand';
import { condensed, mono } from './roadrunnerUi';

const MANIFEST = '/api/functions/serveRoadrunnerManifest';
const ICON = '/api/functions/serveRoadrunnerIcon?size=180';
const WORKER = '/api/functions/serveRoadrunnerServiceWorker';
const DISMISSED = 'roadrunner:install-dismissed';

const isStandalone = () =>
  (typeof window !== 'undefined' &&
    (window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true));

// ── THE BOOK, ON THE PHONE, AS AN APP ─────────────────────────────────────────
// A haulier does not open a website to price a week's loads. He opens an app, and if
// it is not on the home screen beside the fuel card and the tacho app then it is not
// a thing he uses. So Roadrunner carries its own manifest, its own amber icon and its
// own offline shell: tap it and the book opens full screen with no address bar and no
// browser chrome, which is the whole difference between a tool and a web page.
//
// The manifest is swapped only while the book is open and put back on the way out, so
// saving this page saves Roadrunner and saving any other page saves that one instead.
export default function RoadrunnerInstall() {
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

    // ── the manifest, and everything a phone reads off the page ──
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

    put('meta[name="apple-mobile-web-app-capable"]', 'meta', {
      name: 'apple-mobile-web-app-capable',
      content: 'yes',
    });
    put('meta[name="apple-mobile-web-app-status-bar-style"]', 'meta', {
      name: 'apple-mobile-web-app-status-bar-style',
      content: 'black-translucent',
    });
    put('meta[name="apple-mobile-web-app-title"]', 'meta', {
      name: 'apple-mobile-web-app-title',
      content: 'Roadrunner',
    });
    put('link[rel="apple-touch-icon"]', 'link', { rel: 'apple-touch-icon', href: ICON });

    // ── the offline shell ──
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register(WORKER, { scope: '/' }).catch(() => {
        // a worker that will not register is a phone that will not install this,
        // not a book that will not open — the page carries on either way
      });
    }

    // ── the install door ──
    const onPrompt = (e) => {
      e.preventDefault();
      setPrompt(e);
    };
    const onInstalled = () => setInstalled(true);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);

    // iPhone has no install event: the only way in is the Share sheet, so it gets
    // told that in words rather than being shown a button that cannot work.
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
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '9px 13px',
        background: 'rgba(255,176,32,0.10)',
        borderBottom: '1px solid rgba(255,176,32,0.34)',
      }}
    >
      <img
        src={ICON}
        alt=""
        width={26}
        height={26}
        style={{ borderRadius: 6, flexShrink: 0, display: 'block' }}
      />

      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontFamily: condensed,
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: '0.16em',
            color: RR.neon,
            textTransform: 'uppercase',
          }}
        >
          Put the book on the phone
        </div>
        <div style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.08em', color: RR.dim, marginTop: 2 }}>
          {ios ? 'tap share, then “add to home screen”' : 'full screen · no address bar · opens in one tap'}
        </div>
      </div>

      {prompt ? (
        <button
          type="button"
          onClick={install}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            background: RR.amber,
            color: RR.cab,
            border: 'none',
            borderRadius: 4,
            padding: '7px 12px',
            fontFamily: condensed,
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <Download size={13} /> Install
        </button>
      ) : null}

      <button
        type="button"
        onClick={hide}
        aria-label="Not now"
        style={{
          background: 'transparent',
          border: 'none',
          padding: 4,
          cursor: 'pointer',
          color: RR.faint,
          lineHeight: 0,
          flexShrink: 0,
        }}
      >
        <X size={14} />
      </button>
    </div>
  );
}