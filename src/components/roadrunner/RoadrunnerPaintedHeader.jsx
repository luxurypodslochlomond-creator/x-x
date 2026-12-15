import React, { Suspense } from 'react';
import { Link, useLocation } from 'react-router-dom';
import useTruckHorn from '@/hooks/useTruckHorn';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import RoadrunnerBird, { birdViewBox } from '@/components/roadrunner/RoadrunnerBird';
import { BookMark, ArchiveMark, LockMark, MicMark, RoadMark, GateMark } from '@/components/roadrunner/RoadrunnerMarks';
const LanguageButton = React.lazy(() => import('@/components/shared/LanguageButton'));

// The yard's own sign. The bird and the name are up top where a man looks for them,
// and every door on the rail is a mark drawn in this one hand — no borrowed pictures,
// no menu of generic glyphs. UF51 is not on the cab: a haulier opening his own book
// should not be told which building he is standing in.
//
// ── EVERY DOOR, AND WHAT IS BEHIND IT, ON ONE LINE ─────────────────────────
// Brian, 15 December: "make the nav coolasfuck, do all the info there at fingertips".
// The rail used to carry four doors and nothing else, so the front of the yard itself
// had no door at all, and a man had to open something to find out what was inside it.
// Now the dash carries every room the product has, each with the one line that says
// what is in there — what it is, every ticket, the PODs, the ten plain lines, and the
// page that asks what the job costs you and wants no name. Nothing is hidden behind a
// menu, and nothing needs explaining once you can read the rail.
const doors = [
  { label: 'the yard', gloss: 'what it is', to: '/roadrunner', Mark: RoadMark },
  { label: 'the book', gloss: 'every ticket', to: '/AdminRoadrunnerInvoices', Mark: BookMark },
  { label: 'the papers', gloss: 'PODs, CMRs', to: '/RoadrunnerArchive', Mark: ArchiveMark },
  { label: 'the conditions', gloss: 'ten plain lines', to: '/RoadrunnerTerms', Mark: LockMark },
  { label: 'tell it straight', gloss: 'no name needed', to: '/roadrunner/what-it-costs', Mark: MicMark },
  // The way out lives on the dash now, not in the footer. A footer is the last thing a man
  // reads on a page he has already given up on; the door out of the yard belongs with the
  // other doors, where he looked for it in the first place.
  { label: 'the way out', gloss: 'back to UF51', to: '/', Mark: GateMark },
];

export default function RoadrunnerPaintedHeader({ title = false }) {
  const { t } = useRoadrunnerLanguage();
  const honk = useTruckHorn();
  const { pathname } = useLocation();
  const Name = title ? 'h1' : 'span';
  return (
    <header className="rrf-yard-head">
      <div className="rrf-native-header">
        <Link to="/roadrunner" className="rrf-identity" aria-label="Roadrunner">
          <svg width="38" height="30" viewBox={birdViewBox} aria-hidden="true"><RoadrunnerBird plumage /></svg>
          <Name className="rrf-western rrf-wordmark">{t('Roadrunner')}</Name>
        </Link>
        <div className="rrf-header-controls">
          <button type="button" onClick={honk} aria-label={t('Honk the horn')} title={t('Give it a honk')} className="rrf-horn">
            <svg width="23" height="23" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h7l7-5v14l-7-5H4zM8 16v5h4v-4M22 10q4 4 0 8M22 6l2-2M22 22l2 2" /></svg>
          </button>
          <Suspense fallback={<span className="rrf-language-space" />}><LanguageButton tone="paper" size={23} /></Suspense>
        </div>
      </div>
      <nav className="rrf-yard-rail" aria-label={t('the yard')}>
        {doors.map(({ label, gloss, to, Mark }) => {
          const here = pathname === to;
          return (
            <Link key={label} to={to} className={here ? 'is-here' : undefined} aria-current={here ? 'page' : undefined}>
              <Mark size={21} tone="currentColor" />
              <span className="rrf-yard-label">{t(label)}</span>
              <span className="rrf-yard-gloss">{t(gloss)}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}