import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import searchOnDevice from '@/components/climate/recordLocalSearch';
import WhatItFound from './WhatItFound';

// ── NO SUCH ADDRESS ─────────────────────────────────────────────────────────────
// Brian, 6 December, 3am: "coolasfuck never seen before... 404 kid on but with less
// coming soon". He was right about the page it was. It was the platform's own grey
// default — "Page Not Found", a friendly house button, and a note telling the owner the
// AI had not built the page yet — sitting at the bottom of a record whose whole argument
// is that it does not dress anything up.
//
// So this is not an apology and it is not a promise. "Coming soon" is the most common lie
// on the internet and it is the one thing this page must never say. It says the address
// is not here, says why that is the honest answer rather than a delay, and then does the
// one thing no 404 anybody has seen does: it reads the words in the address you got wrong
// and searches the record for them, on your own device, and shows you what is actually
// held. A wrong address becomes a way in.
const DOORS = [
  { label: 'THE RECORD', note: 'what is happening to the planet, sourced', to: '/TogetherChangeClimate' },
  { label: 'THE WIRE', note: 'what changed, where, who says so', to: '/ClimateWire' },
  { label: 'THE WALL', note: 'the drawings', to: '/ClimateCartoons' },
  { label: 'THE SOUND', note: 'music, free, no ads', to: '/ClimateMusic' },
  { label: 'THE TOOLS', note: 'everything built, all free', to: '/' },
];

const wordsIn = (path) =>
  String(path || '')
    .split(/[^\p{L}\p{N}]+/u)
    .filter((w) => w.length > 1);

const picksFrom = (results) => {
  const r = results || {};
  return [
    ...(r.solutions || []).slice(0, 2).map((i) => ({
      kind: 'SOLUTION',
      title: i.title,
      href: `/ClimateDetail/${i.entry_type || 'solution'}/${i.id}`,
    })),
    ...(r.crises || []).slice(0, 2).map((i) => ({
      kind: 'CRISIS',
      title: i.title,
      href: `/ClimateDetail/climate_crisis/${i.id}`,
    })),
    ...(r.wire || []).slice(0, 2).map((i) => ({
      kind: 'WIRE',
      title: i.headline,
      href: `/ClimateWireEntry/${i.id}`,
    })),
    ...(r.actions || []).slice(0, 1).map((i) => ({
      kind: 'ACTION',
      title: i.title,
      href: `/ClimateDetail/action/${i.id}`,
    })),
    ...(r.cartoons || []).slice(0, 1).map((i) => ({
      kind: 'DRAWING',
      title: i.title || i.artist_name,
      href: '/ClimateCartoons',
    })),
    ...(r.tracks || []).slice(0, 1).map((i) => ({
      kind: 'MUSIC',
      title: i.title,
      href: '/ClimateMusic',
    })),
  ].slice(0, 6);
};

export default function NoSuchAddress({ path, children }) {
  const asked = String(path || '').replace(/^\//, '');
  const [state, setState] = useState('looking');
  const [picks, setPicks] = useState([]);

  useEffect(() => {
    const words = wordsIn(asked);
    if (words.length === 0) {
      setState('nothing');
      return;
    }
    let live = true;
    setState('looking');
    searchOnDevice(words.join(' '))
      .then((found) => {
        if (!live) return;
        const next = picksFrom(found?.results);
        setPicks(next);
        setState(next.length ? 'found' : 'nothing');
      })
      .catch(() => {
        // The search is the record's own device index and needs no permission, so a
        // failure here is a device refusing a call, not a reason to accuse the address.
        // The doors below still work, so the page stays a page.
        if (live) setState('nothing');
      });
    return () => {
      live = false;
    };
  }, [asked]);

  return (
    <div className="min-h-screen bg-[#f4efe4] text-[#1a1612] twcc-scanlines relative">
      <div className="max-w-2xl mx-auto px-6 py-16 space-y-9 relative z-10">
        <header>
          <p className="font-mono text-[9px] font-black tracking-[0.22em] text-[#b3261e]">
            404 · RETURNED TO SENDER
          </p>
          <h1 className="mt-4 text-[2.6rem] sm:text-6xl font-black leading-[0.92] tracking-tight">
            No such address
            <br />
            <span className="text-[#b3261e]">on the record.</span>
          </h1>
          <p className="mt-5 font-mono text-[11px] leading-relaxed text-[#6b6258] break-all">
            you asked for /{asked}
          </p>
        </header>

        <p className="text-base sm:text-lg font-bold leading-snug text-[#1a1612]">
          It is not coming soon, and it has not been taken down. Nothing was ever at this
          address — and saying so costs less than promising you a page that may never exist.
        </p>

        <WhatItFound state={state} picks={picks} />

        <section className="border-t border-[#1a1612]/15 pt-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#6b6258] mb-2">
            Five doors · all of them open now
          </p>
          <ul className="divide-y divide-[#1a1612]/10">
            {DOORS.map((door) => (
              <li key={door.to}>
                <Link to={door.to} className="group flex items-baseline gap-3 py-3">
                  <span className="font-mono text-[10px] font-black tracking-[0.16em] text-[#b3261e] w-[86px] flex-shrink-0">
                    {door.label}
                  </span>
                  <span className="text-sm text-[#1a1612]/80 leading-snug group-hover:text-[#1a1612] transition-colors">
                    {door.note}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {children}

        <p className="pt-2 font-mono font-black tracking-[0.3em] text-[11px] text-[#b3261e]">
          x = x
        </p>
      </div>
    </div>
  );
}