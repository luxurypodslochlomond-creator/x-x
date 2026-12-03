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

  return null;
}