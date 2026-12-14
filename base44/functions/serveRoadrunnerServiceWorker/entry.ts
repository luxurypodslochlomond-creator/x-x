/**
 * ROADRUNNER'S OFFLINE LAYER.
 *
 * A haulier's phone is in a lay-by, a yard with one bar of signal, or a services with
 * none at all. Without a worker the book cannot even open there — the browser shows its
 * own dinosaur instead of his invoices, which is the moment he stops trusting it.
 *
 * With it, the app itself is kept and opens from the phone. Nothing about the money is
 * cached: an invoice read from a stale cache is worse than an invoice that says it could
 * not load, because one of those can be sent to a customer. The shell opens, the data
 * asks the network, and if there is no network it says so honestly.
 *
 * The Service-Worker-Allowed header is what lets a worker served from /api/functions/...
 * control the whole app rather than only that folder.
 */

import { serviceWorkerFetch } from '../../shared/serviceWorkerFetch.ts';

export default async function (req: Request): Promise<Response> {
  try {
    const swCode = `
const CACHE = 'roadrunner-v1';

self.addEventListener('install', () => { self.skipWaiting(); });

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => /^roadrunner-v[0-9]+$/.test(k) && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

${serviceWorkerFetch}
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  appFetch(e, CACHE);
});
`;

    return new Response(swCode, {
      headers: {
        'Content-Type': 'application/javascript',
        'Cache-Control': 'no-cache',
        'Service-Worker-Allowed': '/',
      },
    });
  } catch (error) {
    console.error('Roadrunner offline layer:', error);
    return Response.json({ error: 'Could not load offline support' }, { status: 500 });
  }
}