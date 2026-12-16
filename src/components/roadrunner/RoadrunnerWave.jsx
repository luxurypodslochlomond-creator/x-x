import React from 'react';
import RoadrunnerBird, { birdViewBox } from '@/components/roadrunner/RoadrunnerBird';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE WAVE ──────────────────────────────────────────────────────────────────
// Gill, 16 December: she wants to know one of ours when she passes it — the way Land Rover
// folk have waved at each other for fifty years, only with a lorry in it.
//
// There is nothing to build for that except the mark itself and the words that say what it
// means, so this is a sticker and a way to print it: the bird, one line of capitals, and a
// sentence underneath for the person who has not heard of any of this. The bird is drawn in
// one flat ember rather than in full plumage on purpose — a mark seen through a windscreen at
// twenty yards is a shape and a colour, and a sticker that has to be walked up to is a
// business card, not a wave.
//
// The printing is done by the browser, and the print rules in the stylesheet take the whole
// page off the sheet so what comes out of a printer is the sticker and nothing around it.
export default function RoadrunnerWave() {
  const { t } = useRoadrunnerLanguage();

  return (
    <section className="rrw-band">
      <div className="rrw-sticker">
        <svg className="rrw-bird" viewBox={birdViewBox} aria-hidden="true">
          <RoadrunnerBird color="#D2451E" />
        </svg>
        <p className="rrw-head">{t('Wave if you see the bird')}</p>
        <p className="rrw-line">{t('The wave Land Rover folk have always given each other, only with a lorry in it.')}</p>
      </div>
      <p className="rrw-community">
        {t('It is a community. It just has no membership card — the mark on the door is the card.')}
      </p>
      <button type="button" className="rrw-print" onClick={() => window.print()}>
        {t('Print the mark')}
      </button>
      <p className="rrw-how">
        {t('Stick it in the windscreen. Then the hand goes up when you pass one of ours.')}
      </p>
    </section>
  );
}