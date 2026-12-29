import React, { Suspense, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import useV8Audio from '@/hooks/useV8Audio';
import { ShareMark } from '@/components/roadrunner/RoadrunnerMarks';
import RoadrunnerShare from '@/components/roadrunner/RoadrunnerShare';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import RoadrunnerBird, { birdViewBox } from '@/components/roadrunner/RoadrunnerBird';
import RoadrunnerNavigation from '@/components/roadrunner/RoadrunnerNavigation';
import SheetIndexButton from '@/components/roadrunner/sheet/SheetIndexButton';
import SheetIndex from '@/components/roadrunner/sheet/SheetIndex';
import useNavSignal from '@/components/roadrunner/useNavSignal';
const LanguageButton = React.lazy(() => import('@/components/shared/LanguageButton'));

// The yard's own sign. The bird and the name are up top where a man looks for them,
// and every door on the rail is a mark drawn in this one hand — no borrowed pictures,
// no menu of generic glyphs. UF51 is not on the cab: a haulier opening his own book
// should not be told which building he is standing in.
//
// ── ONE SIGN OVER EVERY DOOR IN THE PRODUCT ──────────────────────────────────
// This header used to belong to the yard and the drivers' page only. The book, the
// papers and the conditions wore a different masthead with different doors, so walking
// from the yard into the book changed the menu and the light, and the product stopped
// looking like itself halfway through. It is the same sign on every page now, standing on
// the record's paper, with the same five doors underneath it and the one you are standing
// in lit. The sheet below it can be paper or a dark cab — the sign does not change.
export default function RoadrunnerPaintedHeader({ title = false, current }) {
  const { t } = useRoadrunnerLanguage();
  const beep = useV8Audio();
  const [shareOpen, setShareOpen] = useState(false);
  const [indexOpen, setIndexOpen] = useState(false);
  const { pathname } = useLocation();
  const needsYou = useNavSignal(pathname);
  const [soundError, setSoundError] = useState('');
  const playSound = async (play) => {
    setSoundError('');
    try {
      await play();
    } catch (error) {
      setSoundError(error.message === 'This browser cannot play this sound.'
        ? t('This browser cannot play this sound.')
        : t('Sound could not start. Tap again to retry.'));
    }
  };
  const Name = title ? 'h1' : 'span';
  return (
    <header className="rrf-yard-head">
      <div className="rrf-native-header">
        {/* ── THE MOTOR ANSWERS ──────────────────────────────────────────────────
            Brian, 15 December: the bird's chirp was the one sound on the yard that read as a
            ringtone rather than a motor, so the mark answers with the engine the painting is
            of — a 16.4-litre V8 catching and blipping the throttle. It is not the horn that
            does it; the horn is a real horn and stays one. The name beside the bird is still
            the way home, so a thumb that meant the yard lands there and a thumb that was only
            curious gets the motor.
            And since 15 December it is the real thing: the V8 recording Benji the cowboy
            sent in, played at zero compression from our own storage, rather than the
            synthesised engine that stood in for it. The bird and the name both give it. */}
        <div className={title ? 'rrf-identity rrf-identity-yard' : 'rrf-identity'}>
          <button type="button" onClick={() => playSound(beep)} className="rrf-bird" aria-label={t('Play the engine')} title={t('Play the engine')}>
            <svg width="34" height="27" viewBox={birdViewBox} aria-hidden="true"><RoadrunnerBird plumage /></svg>
          </button>
          {/* The name answers as well as goes home: a tap still takes you to the yard,
              and the motor catches on the way. */}
          <Link to="/roadrunner" onClick={() => playSound(beep)} className="rrf-identity-words" aria-label="roadrunner19" translate="no">
            <Name className="rrf-western rrf-wordmark">roadrunner19</Name>
            {/* ── THE STRAPLINE IS ONE WORD, AND IT IS THE NAME'S OTHER HALF ───────
                Brian, 15 December: "our tagline isn't what it is it's ROADRUNNER :
                INTELLIGENCE underneath". The three things a haulier carries was a good
                line, but it was a sentence doing a mark's job: read once, remembered as
                nothing. The sign now reads as a lockup — the name, and underneath it the
                one word that says what the motor of this thing is. One word survives a
                windscreen at a distance and a thumbnail on a phone; a sentence does not.
                It stays on the yard alone, because a strapline repeated on every page
                stops being a strapline and becomes furniture. */}
            {title ? <span className="rrf-tagline">{t('intelligence')}</span> : null}
          </Link>
        </div>
        <div className="rrf-header-controls">
          {/* ── THE MEGAPHONE IS GONE ────────────────────────────────────────────
              Brian, 15 December: "take the megaphone icons away and make the roadrunner
              and the logo and the truck make noise". A speaker glyph is a control; the
              yard's own marks are the instrument. So the horn button has left the sign
              and the sounds now come from the things the page is made of — the bird, the
              name beside it, and the truck herself down the page. Nothing was lost: the
              horn is louder than it ever was, it just answers to the picture now. */}
          {/* ── ONE WORD INSTEAD OF A TAB BAR ────────────────────────────────────
              The six-door rail left the handset on 29 December. It was a row of marks,
              then a pill of glass, then an ink plate with a travelling light — three
              shapes of the same borrowed object. What is here now is a contents page:
              three ruled lines, the word, and one dot that only burns when the book
              actually needs him. */}
          <SheetIndexButton open={indexOpen} onOpen={() => setIndexOpen(true)} signal={needsYou} />
          <Suspense fallback={<span className="rrf-language-space" />}><LanguageButton tone="paper" size={23} /></Suspense>
          {/* ── THE SHARE CAME UP TO THE SIGN ────────────────────────────────────
              Brian, 15 December: the card's button sat in the lid looking like a button
              from an older website. A plate in a band of colour is the one thing on this
              page that is not a mark, and the yard is the page you send — so the share is
              a third drawn mark in the masthead, beside the horn and the tongue, and the
              lid goes back to being a lid. Yard only: the card belongs to the yard. */}
          {title ? (
            <button
              type="button"
              onClick={() => setShareOpen(true)}
              aria-label={t('send the card')}
              title={t('send the card')}
              className="rrf-head-share"
            >
              <ShareMark size={22} tone="currentColor" />
            </button>
          ) : null}
        </div>
      </div>
      {soundError ? <p role="alert" className="px-4 pb-2 text-sm text-record-red">{soundError}</p> : null}
      {/* ── THE DOORS ARE UNDER THE SIGN, ON EVERY GLASS ────────────────────────
          Brian, 27 December: "custom of nav at top of screen and make sure order is right".
          The order was wrong, and it was wrong in the plainest way: on a handset the sign
          sat at the top and the doors sat at the bottom, so reading the screen top to
          bottom a man got the name, then the page, then the menu — the menu of the thing he
          was already inside. The doors belong under the sign, in the order a day runs, and
          then the work. One pane, top to bottom: who this is, where you can go, what you are
          reading. Both navs live here now; the CSS decides which one a given glass shows. */}
      <RoadrunnerNavigation current={current} placement="desktop" />

      {/* The contents page, opened from the sign. It lives here rather than in a page so
          every room of the product reaches it the same way, from the same word. */}
      <SheetIndex open={indexOpen} onClose={() => setIndexOpen(false)} current={current} />

      {title ? <RoadrunnerShare open={shareOpen} onClose={() => setShareOpen(false)} painted /> : null}
    </header>
  );
}