import React, { Suspense, useEffect, useLayoutEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import useNarrow from '@/components/roadrunner/useNarrow';
import RoadrunnerInstall from './RoadrunnerInstall';
import RoomBoundary from './RoomBoundary';
import { SiteLanguageProvider } from '@/components/shared/SiteLanguage';
import { RR } from './roadrunnerBrand';
import RoadrunnerLanguage from '@/components/roadrunner/RoadrunnerLanguage';
import RoadrunnerLanguageStatus from '@/components/roadrunner/RoadrunnerLanguageStatus';
import RoadrunnerPaintedHeader from '@/components/roadrunner/RoadrunnerPaintedHeader';
import RoadrunnerPaintedFooter from '@/components/roadrunner/RoadrunnerPaintedFooter';
import useSendToYard from '@/components/roadrunner/yard/useSendToYard';
import useWarmRooms from '@/components/roadrunner/useWarmRooms';
import { groundOf, GROUND_KEY, groundVars } from '@/components/roadrunner/cab/cabGround';
import '@/components/roadrunner/roadrunner-painted.css';
import '@/components/roadrunner/roadrunner-mobile.css';
import '@/components/roadrunner/roadrunner-record.css';
import '@/components/roadrunner/sheet/roadrunner-sheet.css';
import '@/components/roadrunner/roadrunner-status.css';
import '@/components/roadrunner/roadrunner-connections.css';
import '@/components/roadrunner/roadrunner-hero.css';

// Roadrunner's own shop. Its own masthead, its own marks, its own foot, and a way
// back out that is one tap — so a haulier never has to find his book inside another
// product's menu, and never has to hunt for the door out of it either.
export default function RoadrunnerShell({ current, children }) {
  // ── ONE GROUND, EXCEPT THE INSTRUMENT ──────────────────────────────────────
  // Brian, 15 December, the second time he said it: "why papers and yours and rule in
  // navigation feel like going to another website... didn't feel connected". He was right
  // and the fault was the ground under his feet. The yard and the drivers' page stood on
  // the record's paper, and the papers and the rules stood on a violet-black slab, so two
  // taps from the front door put a man on something that looked like somebody else's site
  // with our sign bolted to the top of it.
  //
  // Every page now stands on the yard's own paper: same ground, same ink, same rule under
  // the sign, so walking through a door changes the page and nothing else. Only the book
  // keeps the dark cab, and it keeps it on purpose — the book is the instrument, the place
  // figures are read at four in the morning, and a lit panel is the right ground for a
  // reading. Everything else is a page of the same book, and now it looks like one.
  const narrow = useNarrow(760);
  // ── THE CAB KEEPS THE DARK TOO, AND FOR THE SAME REASON ──
  // The book is the instrument and the cab is the windscreen: both are read in the dark, both
  // paint their own ground, and a dark panel inside a paper shell would look like a hole cut in
  // the page. Everything else is still paper.
  const painted = narrow || (current !== 'book' && current !== 'cab');
  const { pathname } = useLocation();

  // ── THE ROOMS DRAWN FOR THE DARK, ON A PHONE TOO ───────────────────────────
  // Brian, 30 December: "feels complex and not connected". He was looking at a real fault and
  // not a matter of taste. Four rooms in this product are inked in the cab's cream because they
  // are figures read in the dark — the book, the hours, the cab and the reading room — and every
  // other room is inked in ink because it is paperwork written on paper. On a laptop that held:
  // the shell gave the book and the cab their dark ground. On a handset it did not, because the
  // line above says "on a narrow screen everything is paper", so the book and the hours were
  // drawn in cream on cream and read as a nearly blank page. Two rooms that a man cannot see are
  // two rooms that feel like somebody else's product.
  //
  // So the ground now follows what the room is for, on every screen. Nothing else moves: the sign,
  // the rail and the lid stay exactly as they were (that is what `painted` still decides), and the
  // paper rooms stay paper, because a maintenance file and a sheet of jobs really are paperwork.
  const INSTRUMENT_ROOMS = ['book', 'cab', 'digestion', 'readings'];
  const instrument = INSTRUMENT_ROOMS.includes(current);
  // The driver's own choice, set in the cab and honoured here — one key, so a man who made the
  // glass quiet at four in the morning does not have to make it quiet again one door along.
  const [groundMode, setGroundMode] = useState(() => {
    try {
      return localStorage.getItem(GROUND_KEY) || 'cab';
    } catch {
      return 'cab';
    }
  });
  useEffect(() => {
    try {
      setGroundMode(localStorage.getItem(GROUND_KEY) || 'cab');
    } catch {
      /* The last choice still stands. */
    }
  }, [pathname]);
  const ground = groundOf(groundMode);
  // ── A CAB REPORTS WITHOUT ANYBODY PRESSING ANYTHING ────────────────────────
  // Mounted here, once, so every room of the book sends: a man writes his sheet in the room
  // he was already in, and the yard hears about it. If this phone has not joined a yard the
  // hook does nothing at all — no request, no timer, no cost.
  useSendToYard();
  // ── AND THE NEXT ROOM IS ALREADY IN THE PHONE ──────────────────────────────
  // See useWarmRooms: the doors are fetched after the first screen has settled, so a tap opens
  // a room instead of starting a download.
  useWarmRooms();
  useLayoutEffect(() => {
    if (narrow) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, narrow]);

  return (
    // The tongue door in the gantry reads and writes the platform's one language choice.
    // Without this provider it would save nothing at all — a door painted on a wall.
    <SiteLanguageProvider>
    <RoadrunnerLanguage>
    <div data-roadrunner="" className={`rrf-product-shell${painted ? ' rrf-painted-shell' : ''}${current === 'front' ? ' rr-record-home' : ''}`} style={instrument ? { ...groundVars(ground), minHeight: '100vh' } : painted ? undefined : { background: RR.slate, minHeight: '100vh', color: RR.bone }}>
      {/* ── ONE SIGN, EVERY PAGE ────────────────────────────────────────────────
          The book, the papers and the conditions used to wear a different masthead with a
          different set of doors, so the product changed its own menu halfway through and
          stopped feeling like itself. Every page now stands under the same painted sign and
          the same six doors; only the sheet below it differs — paper for the yard and the
          drivers' page, the dark cab for the working screens. */}
      <RoadrunnerPaintedHeader title={current === 'front'} current={current} />
      <RoadrunnerLanguageStatus />
      {/* ── THERE IS NO SECOND MENU ANY MORE ────────────────────────────────────
          The job sheet and the readings used to live on a little strip that only appeared
          inside the book, which meant two menus and one of them hidden inside a room. Both
          are doors on the one rail now (see roadrunnerDoors.js), so this is the only
          navigation the product has, on every page, in the same order. */}

      {/* ── ONE ROOM, ONE WALL ──────────────────────────────────────────────────
          The book was the only product on the platform with no boundary around a page, so
          one fault in a room replaced the whole product — sign, six doors and motor — with a
          dead black screen, which is what Brian was looking at on 27 December. Now a room that
          fails says so in its own place and the yard is still standing behind it. The key on
          the wrapper means tapping another door opens a fresh room and this one is thrown
          away, so the book can never be stuck on a broken page. */}
      <div className="rrf-room" key={pathname}>
        <RoomBoundary>
          <Suspense fallback={<div className="rrf-room-loading" role="status">…</div>}>
            {children}
          </Suspense>
        </RoomBoundary>
      </div>

      {/* ── THE OFFER GOES LAST, NOT FIRST ──────────────────────────────────────
          The book can be saved to the phone as its own app — its own amber icon, its own
          full-screen window, no browser around it. It used to sit directly under the
          masthead, which meant the first thing a man saw when he opened his book was a
          strip asking him to install something. That is the app talking about itself
          before it has shown him a single figure. The work comes first; the offer is made
          at the foot of the page, once he has seen what he would be installing. */}
      <RoadrunnerInstall painted={painted} />

      {/* ── ONE LID ON EVERY PAGE ────────────────────────────────────────────────
          The painted foot was only fitted to the two paper pages, so the book, the papers
          and the rules ended on a bare line of copyright in a different hand — the same
          drift the masthead had before it was made one sign. Every page of the product now
          ends on the same painted lid, and only the yard gets the extra plate on it, because
          the yard is the thing you send. */}
      <RoadrunnerPaintedFooter card={current === 'front'} />
    </div>
    </RoadrunnerLanguage>
    </SiteLanguageProvider>
  );
}