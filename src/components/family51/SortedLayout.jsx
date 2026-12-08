import React, { useLayoutEffect, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import SortedHeader from './SortedHeader';
import { SiteLanguageProvider } from '@/components/shared/SiteLanguage';
import SiteTranslator from '@/components/shared/SiteTranslator';

// Stop the browser re-applying the old scroll position on back/forward.
if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

export default function SortedLayout({ children, currentPage }) {
  const navigate = useNavigate();
  const location = useLocation();

  // Every SORTED page lands at the top — useLayoutEffect runs before paint,
  // so the new page never flashes at the old scroll position.
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Some browsers re-apply the saved scroll position on back/forward AFTER our
  // layout-effect reset — re-pin to the top on the next frame so they can't win.
  useEffect(() => {
    const onPop = () => requestAnimationFrame(() => window.scrollTo(0, 0));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // ── THE TONGUE IS NOT A UF51 FEATURE ─────────────────────────────────────────
  // SORTED wears its own shell and never sat inside the platform's layout, so the language
  // door in the platform's menu did not exist here at all: a reader who needed a scary
  // letter explained in Yoruba or Urdu got English and no way to say otherwise. The provider
  // and the translator travel with this shell now, so the tongue picked on the front door is
  // already picked when someone frightened opens a letter here — and it costs them nothing.
  return (
    <SiteLanguageProvider>
      <div style={{ minHeight: '100dvh',       background: '#fcfaf6', color: '#1c1c1e', position: 'relative', overflowX: 'hidden', WebkitOverflowScrolling: 'touch', fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", system-ui, sans-serif' }}>
        <SiteTranslator />

        {/* Subtle paper warmth — barely perceptible gradient, no jiggle */}
        <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
          background: 'radial-gradient(ellipse 90% 50% at 50% 0%, rgba(198,153,92,0.04) 0%, transparent 60%)' }} />

        {/* STICKY HEADER */}
        <SortedHeader />

        {/* BACK BUTTON - Only show if not on main Sorted page */}
        {currentPage !== 'Sorted' && (
          <div style={{ padding: '12px 20px 0' }}>
            <button
              onClick={() => navigate(-1)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 8,
                color: '#c6995c',
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              <ArrowLeft size={16} />
              <span>BACK</span>
            </button>
          </div>
        )}

        {/* Content */}
        <main style={{ maxWidth: '100vw', overflowX: 'hidden', paddingTop: '20px', position: 'relative', zIndex: 1 }}>
          {children}
        </main>

        {/* The mark travels with the family, not just the record. Quiet, but it goes somewhere. */}
        <div style={{ textAlign: 'center', padding: '18px 20px 26px', position: 'relative', zIndex: 1 }}>
          <Link
            to="/XEqualsX"
            style={{ fontSize: 10, letterSpacing: '0.3em', fontWeight: 800, color: '#cc2d2a', textDecoration: 'none' }}
          >
            x = x
          </Link>
        </div>

      </div>
    </SiteLanguageProvider>
  );
}