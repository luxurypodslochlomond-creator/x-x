import React from 'react';
import { Link } from 'react-router-dom';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE LID IS A WORKS PLATE, NOT A POSTER ──────────────────────────────────────
// Brian, 31 December: "why does our footer feel not us and not coolasfuck?"
//
// He was right, and it was not a matter of taste. The lid was a centred stack — links, then the
// name, then a whisper underneath — with the name still set in the wanted-poster revival. That is
// the last piece of costume in the product: every title on every page had already been cut back to
// the works-plate hand, and the one thing a man sees at the foot of every single room was still
// lettered like a gig poster from a film. A centred stack of three things is a poster's shape; a
// plate's shape is fields on one line, in the order a machine is read.
//
// So the lid is a plate now: the name cut in the same condensed capitals as the rest of the book,
// a hairline running out of it, the two facts etched small beside it, and the way out on the right
// where a thumb finds it. Nothing new is claimed. "Made by hand" and "kept on this phone" are the
// two things that are actually true about this product, and a plate is where a true thing belongs —
// a machine's own riveted label, not a caption under a picture.
export default function RoadrunnerPaintedFooter({ card = false }) {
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
          <Link to="/roadrunner/what-it-costs">{t('your say')}</Link>
          {/* ── THE ROOM THAT HAD NO DOOR AT ALL ──────────────────────────────────
              Found on review, 31 December: /roadrunner/yard and /yard were in the router and
              nothing in the whole product linked to either. A keeper could only reach his own
              yard by typing the address, which is the quietest kind of broken — the page
              worked, and nobody could get to it. This is a door, not the best door, and it is
              on every page because the yard belongs to the yard and not to any one room. */}
          <Link to="/roadrunner/yard">{t('the yard')}</Link>
        </nav>
      </div>
      {card ? <p className="rrf-foot-private">{t('private to the haulier whose book it is')}</p> : null}
    </footer>
  );
}