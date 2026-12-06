import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import NoSuchAddress from '@/components/notfound/NoSuchAddress';

// ── THE 404 IS A PAGE ON THIS RECORD, NOT THE PLATFORM'S DEFAULT ────────────────
// What stood here was the builder's own grey placeholder — "Page Not Found", a rounded
// house button, and an admin note saying the AI had not implemented the page yet. On a
// record that prints its own gaps in the open, that was the one screen still talking in
// somebody else's voice, and it was the screen a mistyped link landed on.
//
// The page itself is NoSuchAddress: it reads the words in the broken address, searches
// the record for them on the reader's own device, and offers the five real doors. This
// wrapper keeps the two things a 404 must still do — tell a crawler the truth, and let a
// keeper see which address is missing — and then gets out of the way.
export default function PageNotFound() {
  const location = useLocation();
  const path = location.pathname.substring(1);

  // A not-found page must be served as a real 404, or a search engine indexes a dead
  // address as though it were a page. Added once the page has actually decided, and
  // removed when the reader moves on.
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'prerender-status-code';
    meta.content = '404';
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  const { data: authData, isFetched } = useQuery({
    queryKey: ['user'],
    queryFn: async () => {
      try {
        const user = await base44.auth.me();
        return { user, isAuthenticated: true };
      } catch (error) {
        return { user: null, isAuthenticated: false };
      }
    },
  });

  const isKeeper = isFetched && authData?.isAuthenticated && authData?.user?.role === 'admin';

  return (
    <NoSuchAddress path={path}>
      {isKeeper && (
        <div className="border-2 border-[#1a1612]/20 bg-[#efe7d6] p-4">
          <p className="font-mono text-[10px] font-black uppercase tracking-[0.18em] text-[#1a1612]">
            Keeper · no route matches this address
          </p>
          <p className="mt-2 font-mono text-[11px] leading-relaxed text-[#6b6258] break-all">
            /{path}
          </p>
          <p className="mt-2 text-[12px] leading-relaxed text-[#6b6258]">
            A reader never sees this. If it is a link from somewhere real, the link or the
            route is wrong; if it is a page you meant to have, it was never built.
          </p>
        </div>
      )}
    </NoSuchAddress>
  );
}