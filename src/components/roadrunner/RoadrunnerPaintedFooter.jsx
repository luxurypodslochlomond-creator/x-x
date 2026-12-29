import React from 'react';
import { Link } from 'react-router-dom';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE LID IS A LID ────────────────────────────────────────────────────────────
// Brian, 15 December: "take away the Roadrunner logo at the footer". He is right, and the
// reason is the one he had already given two turns earlier without meaning to: the bird and
// the name are standing over the top of the page. Printing them again at the bottom is not a
// maker's mark, it is the same mark twice on one sheet — and a mark that appears twice stops
// reading as a signature and starts reading as wallpaper.
//
// So the lid carries only the two things a lid carries: who the book belongs to, and who
// made it. The share went up to the masthead with the horn and the tongue, where a thumb can
// reach it and where it is one drawn mark among marks instead of a button sitting alone in a
// band of colour.
export default function RoadrunnerPaintedFooter({ card = false }) {
  const { t } = useRoadrunnerLanguage();

  return (
    <footer className="rrf-native-footer">
      <nav className="rrf-footer-links" aria-label={t('about Roadrunner')}>
        <Link to="/RoadrunnerTerms">{t('terms')}</Link>
        <Link to="/roadrunner/what-it-costs">{t('your say')}</Link>
      </nav>
      {card ? <p className="rrf-foot-private">{t('private to the haulier whose book it is')}</p> : null}

      {/* The name, lettered, with no bird beside it. A lid that says nothing at all reads as
          a page that failed to finish; the bird over the top of the page is the mark, and the
          name at the foot is the signature. */}
      <span className="rrf-foot-name rrf-western">{t('Roadrunner')}</span>

      {/* ── THE FOOT SAYS WHAT IS TRUE, NOT WHAT SOUNDS WILD ────────────────────────
          Brian, 29 December: "how do we become legendary bro for right reasons". The old
          line here — a cowboy production company — was doing more of the costume work than
          the typeface ever was, and it was the only claim on the product that was neither
          checkable nor true. What is true is smaller and better: this was made by hand, and
          the book stays on the phone it was written on. */}
      <span className="rrf-production">
        {t('made by hand · kept on this phone')}
      </span>
    </footer>
  );
}