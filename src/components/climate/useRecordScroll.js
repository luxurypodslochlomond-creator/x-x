import { useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// A bookmark in this tab's memory, not an analytics event or a stored browsing history.
const bookmarks = new Map();
export default function useRecordScroll(rootRef) {
  const location = useLocation();
  const navigation = useNavigationType();
  const previousPath = useRef(null);
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const saved = bookmarks.get(location.key);
    const samePage = previousPath.current === location.pathname;
    previousPath.current = location.pathname;
    let restoring = navigation === 'POP' && Boolean(saved);
    let active = true, returned = null, frame = 0, observer, settleTimer = 0;
    const oldMode = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    const remember = () => { if (!restoring) bookmarks.set(location.key, { y: window.scrollY }); };
    const stop = () => {
      restoring = false;
      observer?.disconnect();
      returned?.removeAttribute('data-record-returned');
    };
    const capture = (event) => {
      const link = event.target.closest?.('a[href]');
      if (!link || !root.contains(link) || link.origin !== window.location.origin) return;
      const href = link.getAttribute('href');
      const siblings = [...root.querySelectorAll('a[href]')].filter(a => a.getAttribute('href') === href);
      bookmarks.set(location.key, { y: window.scrollY, href, index: siblings.indexOf(link), top: link.getBoundingClientRect().top });
    };
    const restore = () => {
      if (!active || !restoring) return;
      const links = saved.href ? [...root.querySelectorAll('a[href]')].filter(a => a.getAttribute('href') === saved.href) : [];
      const link = links[saved.index || 0];
      if (saved.href && !link) return; // The entry's list is still loading.
      const y = link ? window.scrollY + link.getBoundingClientRect().top - saved.top : saved.y;
      if (document.documentElement.scrollHeight - window.innerHeight < y - 1) return;
      window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
      if (link) { returned = link; link.setAttribute('data-record-returned', ''); }
    };
    if (restoring) {
      observer = new ResizeObserver(() => { cancelAnimationFrame(frame); frame = requestAnimationFrame(restore); });
      observer.observe(root);
      restore();
      document.fonts?.ready.then(restore);
    } else if (location.hash) {
      // Keep old bookmarks on their section while the live evidence above it arrives.
      // The first reader interaction disconnects this observer through stop().
      //
      // ── ONE LANDING, NOT A SERIES OF SNAPS ──────────────────────────────────────
      // Brian, 10 December: tapping Crises on a phone was "jumpy". The observer below was
      // firing on every resize of the record — every picture arriving, every font landing —
      // and each firing was its own instant scroll. So the page snapped, settled, snapped
      // again, and read as a broken tap rather than a door.
      // The record still holds the reader on their section, but it corrects only a real
      // move: a target that has shifted by more than a hair. A page assembling itself
      // underneath a reader should be still, not twitching.
      let landedAt = null;
      const jump = (force) => {
        if (!active) return;
        const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (!target) return;
        const docTop = window.scrollY + target.getBoundingClientRect().top;
        if (!force && landedAt !== null && Math.abs(docTop - landedAt) < 24) return;
        landedAt = docTop;
        if (window.matchMedia('(max-width: 639px)').matches) {
          const header = root.closest('.climate-record')?.querySelector('.record-masthead');
          const top = docTop - (header?.getBoundingClientRect().height || 0) - 8;
          window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
        } else target.scrollIntoView({ block: 'start', behavior: 'instant' });
      };
      observer = new ResizeObserver(() => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => jump(false)); });
      observer.observe(root);
      frame = requestAnimationFrame(() => jump(true));
      // A page still growing long after the tap has a bigger problem than a scroll
      // position, so the record stops correcting and lets the reader be where they are.
      settleTimer = setTimeout(() => observer?.disconnect(), 2600);
    } else if (!samePage) window.scrollTo({ top: 0, behavior: 'instant' });
    window.addEventListener('scroll', remember, { passive: true });
    root.addEventListener('click', capture, true);
    ['pointerdown', 'wheel', 'keydown'].forEach(event => window.addEventListener(event, stop, { passive: true }));
    return () => {
      active = false; observer?.disconnect(); cancelAnimationFrame(frame); clearTimeout(settleTimer);
      window.removeEventListener('scroll', remember); root.removeEventListener('click', capture, true);
      ['pointerdown', 'wheel', 'keydown'].forEach(event => window.removeEventListener(event, stop));
      window.history.scrollRestoration = oldMode;
    };
  }, [location.key, location.pathname, location.hash, navigation, rootRef]);
}