import { prefetchPath } from '@/lib/routePrefetch';
import { usesRecordLayout } from '@/lib/recordRoutes';

// Run before the router downloads, including the short addresses people share.
// Only the opened address loads; this is not background room warming.

export default function preloadEntry(pathname) {
  prefetchPath(pathname === '/' ? '/Welcome' : pathname);

  if (usesRecordLayout(pathname)) {
    import('@/components/climate/ClimateLayout').catch(() => {});
  }
  if (/^\/(?:Sorted[^/]*|Family51)\/?$/i.test(pathname)) {
    import('@/components/family51/SortedLayout').catch(() => {});
  }
  if (/^\/(?:Welcome)?$/i.test(pathname)) {
    import('@/Layout.jsx').catch(() => {});
  }
}