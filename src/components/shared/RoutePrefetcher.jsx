import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { prefetchPath } from '@/lib/routePrefetch';

// A press or keyboard focus starts only that destination. Hover and touchstart
// are not navigation: moving a mouse or scrolling must not import whole rooms.
export default function RoutePrefetcher() {
  const { pathname } = useLocation();
  useEffect(() => {
    // Fetch only the chosen page while its lazy layout is downloading, rather
    // than waiting for the layout to arrive before discovering the page import.
    prefetchPath(pathname);
  }, [pathname]);

  useEffect(() => {
    const onIntent = (event) => {
      if (event.type === 'pointerdown' && event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest('a[href]');
      if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;

      const href = link.getAttribute('href');
      if (!href || href.startsWith('#')) return;

      let url;
      try {
        url = new URL(href, window.location.origin);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      prefetchPath(url.pathname);
    };

    document.addEventListener('pointerdown', onIntent, { passive: true });
    document.addEventListener('focusin', onIntent);

    return () => {
      document.removeEventListener('pointerdown', onIntent);
      document.removeEventListener('focusin', onIntent);
    };
  }, []);

  // ── A MOUSE THAT RESTS ON A DOOR HAS ALREADY CHOSEN IT ───────────────────────
  // A press still starts the door it presses, and that is the whole story on a phone.
  // But on a desktop a reader usually rests on a door for a moment before pressing it,
  // and that moment is the only warning anybody gets. Without it, every click on a
  // machine with a mouse still waited for a chunk to arrive before the room could open
  // — which is most of the reason the record felt quick on a phone and slow on a laptop.
  //
  // So a hover that stays on one link for a tenth of a second starts that one
  // destination: long enough to be a choice, short enough to beat the click. Sweeping
  // the mouse across a rail of doors still fetches nothing — the timer is dropped the
  // instant the pointer leaves the link or lands on another, and moving from a link's
  // text to its own icon is not leaving. Nothing is warmed in the background, nothing is
  // imported on idle, and a reader whose connection asks to save data is left alone.
  useEffect(() => {
    if (navigator.connection?.saveData) return undefined;

    let resting = null;
    let timer = null;

    const doorUnder = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return null;
      const link = target.closest('a[href]');
      if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return null;
      return link;
    };

    const onOver = (event) => {
      const link = doorUnder(event);
      if (!link || link === resting) return;
      resting = link;
      clearTimeout(timer);
      timer = setTimeout(() => {
        const href = link.getAttribute('href');
        if (!href || href.startsWith('#')) return;
        try {
          const url = new URL(href, window.location.origin);
          if (url.origin === window.location.origin) prefetchPath(url.pathname);
        } catch {
          // A malformed address is not a door; the press will deal with it.
        }
      }, 110);
    };

    const onOut = (event) => {
      if (resting && event.relatedTarget instanceof Node && resting.contains(event.relatedTarget)) return;
      resting = null;
      clearTimeout(timer);
    };

    document.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('pointerout', onOut, { passive: true });
    return () => {
      clearTimeout(timer);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerout', onOut);
    };
  }, []);

  return null;
}