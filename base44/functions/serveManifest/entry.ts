Deno.serve(async (req) => {
  try {
    const url = new URL(req.url);
    const hostname = req.headers.get('host') || '';
    const referer = req.headers.get('referer') || '';
    const isCB51 = hostname.includes('cb51.') || referer.includes('/CB51') || referer.includes('/Scott') || url.searchParams.get('brand') === 'cb51';
    const isSorted = referer.includes('/Sorted') || referer.includes('/Family51') || url.searchParams.get('brand') === 'sorted';
    const isClimate = url.searchParams.get('brand') === 'climate' || referer.includes('/TogetherChangeClimate') || referer.includes('/ClimatePlatform') || referer.includes('/Climate');
    // Roadrunner is its own tool on its own phone: a haulier saving his book must get
    // "Roadrunner" under an amber road on the home screen, not this platform's house card.
    const isRoadrunner = url.searchParams.get('brand') === 'roadrunner' || referer.includes('/AdminRoadrunnerInvoices') || referer.includes('/RoadrunnerTerms');

    const manifest = isRoadrunner ? {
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
      icons: [
        { src: '/api/functions/serveRoadrunnerIcon?size=192', sizes: '192x192', type: 'image/png', purpose: 'any' },
        { src: '/api/functions/serveRoadrunnerIcon?size=512', sizes: '512x512', type: 'image/png', purpose: 'any' },
        { src: '/api/functions/serveRoadrunnerIcon?size=512&maskable=1', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
      ],
      categories: ['business', 'productivity'],
      shortcuts: [
        {
          name: 'The book',
          short_name: 'Book',
          description: 'Every ticket, and what is owed',
          url: '/roadrunner',
          icons: [{ src: '/api/functions/serveRoadrunnerIcon?size=192', sizes: '192x192' }]
        },
        {
          name: 'The rules',
          short_name: 'Rules',
          description: 'What the book is, in plain words',
          url: '/RoadrunnerTerms',
          icons: [{ src: '/api/functions/serveRoadrunnerIcon?size=192', sizes: '192x192' }]
        }
      ]
    } : isSorted ? {
      name: "SORTED — We've Got You",
      short_name: "SORTED",
      description: "Decode scary letters instantly. Plain English advice. Nothing stored.",
      start_url: "/Sorted",
      scope: "/",
      display: "standalone",
      orientation: "portrait-primary",
      background_color: "#faf8f5",
      theme_color: "#f5a623",
      icons: [
        { src: "/api/functions/serveOGImage?brand=sorted", sizes: "192x192", type: "image/png", purpose: "any" },
        { src: "/api/functions/serveOGImage?brand=sorted", sizes: "512x512", type: "image/png", purpose: "any" }
      ],
      categories: ["productivity", "finance"],
      shortcuts: [
        {
          name: "Decode Letter",
          short_name: "Decode",
          description: "Paste or photo a letter",
          url: "/Sorted",
          icons: [{ src: "/api/functions/serveOGImage?brand=sorted", sizes: "192x192" }]
        },
        {
          name: "Scam Check",
          short_name: "Scam",
          description: "Check if it's a scam",
          url: "/Sorted",
          icons: [{ src: "/api/functions/serveOGImage?brand=sorted", sizes: "192x192" }]
        }
      ]
    } : isCB51 ? {
      name: "CB51 : CitizenBand51 : Avoid the Noise",
      short_name: "CB51",
      description: "CB51 : CitizenBand51 : Avoid the Noise",
      start_url: "/CB51",
      scope: "/",
      display: "standalone",
      orientation: "portrait-primary",
      background_color: "#000000",
      theme_color: "#06b6d4",
      icons: [
        { src: "/api/functions/serveCB51PNGIcon?size=192", sizes: "192x192", type: "image/png", purpose: "any" },
        { src: "/api/functions/serveCB51PNGIcon?size=512", sizes: "512x512", type: "image/png", purpose: "any" },
        { src: "/api/functions/serveCB51PNGMaskableIcon?size=192", sizes: "192x192", type: "image/png", purpose: "maskable" },
        { src: "/api/functions/serveCB51PNGMaskableIcon?size=512", sizes: "512x512", type: "image/png", purpose: "maskable" }
      ],
      categories: ["productivity", "business"],
      shortcuts: [
        {
          name: "Upload Gig",
          short_name: "Upload",
          description: "Scan a new gig offer",
          url: "/CB51?action=upload",
          icons: [{ src: "/api/functions/serveCB51PNGMaskableIcon?size=192", sizes: "192x192", purpose: "maskable" }]
        },
        {
          name: "Calendar",
          short_name: "Calendar",
          description: "View all shows",
          url: "/CB51CalendarView",
          icons: [{ src: "/api/functions/serveCB51PNGMaskableIcon?size=192", sizes: "192x192", purpose: "maskable" }]
        },
        {
          name: "Messages",
          short_name: "Messages",
          description: "Check inbox",
          url: "/CB51MessageInbox",
          icons: [{ src: "/api/functions/serveCB51PNGMaskableIcon?size=192", sizes: "192x192", purpose: "maskable" }]
        }
      ],
      share_target: {
        action: "/CB51?share=true",
        method: "POST",
        enctype: "multipart/form-data",
        params: {
          files: [
            {
              name: "file",
              accept: ["application/pdf", "image/*"]
            }
          ]
        }
      }
    } : isClimate ? {
      // The name on the home screen is the mark itself. A phone that saves this page gets
      // "x = x" under the icon, which is the one place a reader carries the record around
      // with them — so it should say what the record says, not describe it.
      name: "x = x — The Commons",
      short_name: "x = x",
      description: "A public record of climate emergencies and the positive actions that work — shared openly, internationally.",
      start_url: "/TogetherChangeClimate",
      scope: "/",
      display: "standalone",
      orientation: "portrait-primary",
      background_color: "#141210",
      theme_color: "#b3261e",
      // Real PNGs, at the sizes they claim to be. The icons here used to point at the SVG
      // card while telling the phone it was a 192 and a 512 PNG — a phone that checks, and
      // Android does, then has no icon to put on the Home Screen.
      icons: [
        { src: "/api/functions/serveClimateIcon?size=192&mark=full", sizes: "192x192", type: "image/png", purpose: "any" },
        { src: "/api/functions/serveClimateIcon?size=512&mark=full", sizes: "512x512", type: "image/png", purpose: "any" },
        { src: "/api/functions/serveClimateIcon?size=512&mark=full", sizes: "512x512", type: "image/png", purpose: "maskable" }
      ],
      categories: ["education", "news"],
      shortcuts: [
        {
          name: "Transmission Map",
          short_name: "Map",
          description: "Where the record is being read",
          url: "/ClimateMap",
          icons: [{ src: "/api/functions/serveClimateIcon?size=192&mark=full", sizes: "192x192", type: "image/png" }]
        },
        {
          name: "Global Impact",
          short_name: "Impact",
          description: "Reach by country and nation",
          url: "/ClimateImpact",
          icons: [{ src: "/api/functions/serveClimateIcon?size=192&mark=full", sizes: "192x192", type: "image/png" }]
        }
      ]
    } : {
      name: "Universal Frequency 51",
      short_name: "UF51",
      description: "Heal yourself, heal the planet",
      start_url: "/Welcome",
      scope: "/",
      display: "standalone",
      orientation: "portrait-primary",
      background_color: "#0a0514",
      theme_color: "#22c55e",
      icons: [
        { src: "/icon-192x192.png", sizes: "192x192", type: "image/png", purpose: "any" },
        { src: "/icon-512x512.png", sizes: "512x512", type: "image/png", purpose: "any" },
        { src: "/icon-maskable-192x192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
        { src: "/icon-maskable-512x512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
      ],
      categories: ["health", "lifestyle"],
      // ── THE MENU ON THE ICON ────────────────────────────────────────────────
      // Every other brand on this platform already answers a long press with four
      // places it can open — Roadrunner its book and its rules, SORTED its letter
      // and its scam check, the record its map and its impact. The house app
      // answered with nothing, so the one thing a person saves first was the only
      // one that opened on a single screen with no way anywhere else.
      //
      // These are four real routes in this app, and they are the four a person
      // actually reaches for, not a list of everything. A shortcut menu with
      // fourteen entries in it is a sitemap, and nobody long-presses an icon to
      // read a sitemap.
      display_override: ["standalone", "minimal-ui"],
      shortcuts: [
        {
          name: "The record",
          short_name: "Record",
          description: "Climate solutions, crises and actions, each one dated and sourced",
          url: "/TogetherChangeClimate",
          icons: [{ src: "/icon-192x192.png", sizes: "192x192" }]
        },
        {
          name: "Roadrunner",
          short_name: "Haulage",
          description: "The loads you drove, priced and out the door",
          url: "/roadrunner",
          icons: [{ src: "/api/functions/serveRoadrunnerIcon?size=192", sizes: "192x192" }]
        },
        {
          name: "SORTED",
          short_name: "Sorted",
          description: "Decode the letter. Check the message.",
          url: "/Sorted",
          icons: [{ src: "/icon-192x192.png", sizes: "192x192" }]
        },
        {
          name: "Learn51",
          short_name: "Learn",
          description: "Reading, maths and the things school forgets",
          url: "/Learn51",
          icons: [{ src: "/icon-192x192.png", sizes: "192x192" }]
        }
      ]
    };

    return new Response(JSON.stringify(manifest), {
      headers: {
        'Content-Type': 'application/manifest+json',
        'Cache-Control': 'public, max-age=300' // 5 min cache to catch brand detection changes
      }
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
});