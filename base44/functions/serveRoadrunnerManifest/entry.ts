/**
 * ROADRUNNER'S OWN APP IDENTITY.
 *
 * A manifest is what a phone reads to decide what to put on the home screen: the name
 * under the icon, the picture in the icon, the colour of the bar, and what opens when
 * it is tapped. Served from the platform's shared manifest it would be a brand switch
 * inside another product's file; this is its own, so the book can never be installed as
 * something it is not.
 *
 * Every path here is root-absolute, because a manifest's members resolve against the
 * manifest's own address — and this one lives at /api/functions/serveRoadrunnerManifest.
 */

const MANIFEST = {
  id: '/roadrunner',
  name: 'Roadrunner — haulage invoicing',
  short_name: 'Roadrunner',
  description: 'The loads you drove, priced and out the door. Jobs in, repriced in the open, PDF out.',
  start_url: '/roadrunner',
  scope: '/',
  display: 'standalone',
  display_override: ['standalone', 'minimal-ui'],
  orientation: 'portrait-primary',
  background_color: '#171A20',
  theme_color: '#0B0C0E',
  lang: 'en-GB',
  dir: 'ltr',
  icons: [
    { src: '/api/functions/serveRoadrunnerIcon?size=192', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: '/api/functions/serveRoadrunnerIcon?size=512', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: '/api/functions/serveRoadrunnerIcon?size=512&maskable=1', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
  categories: ['business', 'productivity'],
  shortcuts: [
    {
      name: 'The book',
      short_name: 'Book',
      description: 'Every ticket, and what is owed',
      url: '/roadrunner',
      icons: [{ src: '/api/functions/serveRoadrunnerIcon?size=192', sizes: '192x192' }],
    },
    {
      name: 'The rules',
      short_name: 'Rules',
      description: 'What the book is, in plain words',
      url: '/RoadrunnerTerms',
      icons: [{ src: '/api/functions/serveRoadrunnerIcon?size=192', sizes: '192x192' }],
    },
  ],
};

export default async function (_req: Request): Promise<Response> {
  return new Response(JSON.stringify(MANIFEST), {
    headers: {
      'Content-Type': 'application/manifest+json',
      'Cache-Control': 'public, max-age=300',
      'Access-Control-Allow-Origin': '*',
    },
  });
}