import React, { useState } from 'react';
import RoadrunnerBird, { birdViewBox } from '@/components/roadrunner/RoadrunnerBird';
import RoadrunnerShare from '@/components/roadrunner/RoadrunnerShare';
import { ShareMark } from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE FOOT IS NOT A MENU ──────────────────────────────────────────────────────
// Brian, 15 December: "everything needed instead of going to footer — footer should just
// say COOLASFUCK COWBOY PRODUCTION™ or copyright". He is right: a footer that repeats the
// doors is a second navigation nobody reads. So the foot does the one job a foot should
// do, and it does it in the product's own hand rather than in a line of grey type.
//
// ── AND THEN IT WAS STILL WRONG ─────────────────────────────────────────────────
// Brian, 15 December, looking at the bottom of the yard: "roadrunner at top and bottom not
// consistent... should be coolasfuck red like the [record]... main one hair maybe". He was
// right about both halves. The old lid was the same near-black as the masthead with a small
// bird over a line of letterspaced capitals, which is not the same object as the sign at the
// top however hard the note above it said it was — and a near-black band on a near-black
// page is not a lid at all, it is just where the page stops.
//
// So the lid is the one band on the product that is painted: the record's own signal red, a
// single amber hairline along the top edge where the tube runs, and the SAME lockup as the
// masthead — the bird standing beside the name in the western hand — so a man who has
// scrolled to the bottom sees the maker's mark he came in under and knows whose motor he is
// standing behind. Nothing here is a door except the one plate that sends the card on, and
// that plate is only fitted to the yard, because the yard is the thing you send.
export default function RoadrunnerPaintedFooter({ card = false }) {
  const { t } = useRoadrunnerLanguage();
  const [shareOpen, setShareOpen] = useState(false);

  return (
    <footer className="rrf-native-footer">
      <span className="rrf-foot-lockup">
        <svg width="26" height="21" viewBox={birdViewBox} aria-hidden="true">
          <RoadrunnerBird plumage />
        </svg>
        <span className="rrf-western rrf-foot-name">{t('Roadrunner')}</span>
      </span>

      {card ? <p className="rrf-foot-private">{t('private to the haulier whose book it is')}</p> : null}

      {/* ── THE SHARE CAME DOWN OFF THE PAPER ─────────────────────────────────────
          It used to hang in the cream under the painting, next to a line of explanation, on
          a page that had already said what it was — which is why the bottom of the yard was
          a colour with nothing in it. It is a plate bolted to the back of the motor now, in
          the one place a man already looks when he has finished reading, with the drawn
          share mark on it rather than the word alone. */}
      {card ? (
        <button type="button" className="rrf-foot-share" onClick={() => setShareOpen(true)}>
          <ShareMark size={17} tone="currentColor" />
          {t('send the card')}
        </button>
      ) : null}

      <span className="rrf-production">
        <span aria-hidden="true">©</span> Coolasfuck Cowboy Production<span aria-hidden="true">™</span>
      </span>

      {card ? <RoadrunnerShare open={shareOpen} onClose={() => setShareOpen(false)} painted /> : null}
    </footer>
  );
}