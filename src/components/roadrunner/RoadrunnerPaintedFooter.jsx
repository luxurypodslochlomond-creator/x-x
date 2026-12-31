import React from 'react';
import { Link } from 'react-router-dom';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE LID IS A WORKS PLATE, AND NOW IT IS LAID OUT LIKE ONE ──────────────────
// Brian, 31 December: "footer looks like no thought at all bro".
//
// The last pass got the materials right — the name cut in the book's own hand, a hairline
// out of it, the two true facts beside it — and then laid the whole thing as one run of
// fields that wrapped wherever the glass ran out. On a handset that meant three links
// sliding off the right edge behind whatever the phone put there, under a name that the
// record's front page hid entirely. A plate that runs out of room is a sticker.
//
// So the plate has two registers and they are deliberate: the name and what it is made of
// on the first, the way out on the second, ruled off, every door at a thumb's height, and
// the one plain statement underneath that is true of every room in the product.
//
// Nothing new is claimed. No tracking, no account, nothing to sign up to — a man can check
// all three in ten seconds, which is the only kind of promise worth printing at the bottom
// of a page.
export default function RoadrunnerPaintedFooter() {
  const { t } = useRoadrunnerLanguage();

  return (
    <footer className="rrf-native-footer">
      <div className="rrf-plate">
        {/* The signature, cut rather than painted. No bird: the bird stands over the top of the
            page, and a mark printed twice stops being a signature and becomes wallpaper. */}
        <span className="rrf-foot-name">{t('Roadrunner')}</span>
        <span className="rrf-plate-rule" aria-hidden="true" />
        <span className="rrf-production">{t('made by hand · kept on this phone')}</span>

        <nav className="rrf-footer-links" aria-label={t('about Roadrunner')}>
          <Link to="/RoadrunnerTerms">{t('terms')}</Link>
          <Link to="/roadrunner/your-say">{t('your say')}</Link>
          {/* ── THE ROOM THAT HAD NO DOOR AT ALL ──────────────────────────────────
              Found on review, 31 December: /roadrunner/yard and /yard were in the router and
              nothing in the whole product linked to either. A keeper could only reach his own
              yard by typing the address, which is the quietest kind of broken — the page
              worked, and nobody could get to it. This is a door, not the best door, and it is
              on every page because the yard belongs to the yard and not to any one room. */}
          <Link to="/roadrunner/yard">{t('the yard')}</Link>
        </nav>
      </div>

      <p className="rrf-foot-note">{t('No tracking, no account. Nothing to sign up to.')}</p>
    </footer>
  );
}