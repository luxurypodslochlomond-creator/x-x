import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useV8Audio from '@/hooks/useV8Audio';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { useBinnacle } from '@/components/roadrunner/binnacle/useBinnacle';
import BinnacleDial from '@/components/roadrunner/binnacle/BinnacleDial';
import '@/components/roadrunner/binnacle/roadrunner-binnacle.css';

// ── THE BINNACLE ────────────────────────────────────────────────────────────
// Brian, 29 December: "needs to be coolasfuck custom v8 16 liter scania and contextual to
// roadrunner 19 and our purpose… something never seen before but will resonate with drivers
// and truck owners globally."
//
// Every other yard in the world opens on a photograph of a lorry at sunset. That picture says
// nothing a driver does not already know and nothing at all about the work — which is why the
// painting on this page was always going to be decoration, however well it was painted.
//
// A binnacle is the one thing every driver and every owner reads without being taught: two
// big dials, a badge between them, a counter underneath, and one date that is about to stop
// the motor. So this page is that — the actual instrument cluster of a 16-litre V8, drawn in
// this record's inks — and every needle on it is a true figure off his own book:
//
//   left dial   what is left of the day, from the readings he typed himself
//   right dial  money that is out and not in, from the tickets he has sent
//   counter     what the work has actually paid him
//   badge       V8 16, and it plays the motor, because that is what a badge is for
//   under it    the nearest date that takes the wagon off the road
//
// That is the invention, and it is the honest kind: a dashboard nobody has to trust, because
// every number on it can be walked back to the page it came from — each dial is the door into
// the room that holds it. Nothing here is guessed, sent or generated, and the plate says so by
// showing '—' rather than a comfortable zero when the book has nothing to give it.

export default function Binnacle() {
  const { t } = useRoadrunnerLanguage();
  const beep = useV8Audio();
  const read = useBinnacle();
  const [soundError, setSoundError] = useState('');

  // The same recording the bird and the name play. One motor in the product, not two.
  const sound = async () => {
    setSoundError('');
    try {
      await beep();
    } catch (error) {
      setSoundError(
        error.message === 'This browser cannot play this sound.'
          ? t('This browser cannot play this sound.')
          : t('Sound could not start. Tap again to retry.')
      );
    }
  };

  return (
    <section className="rrb" aria-label={t('the binnacle')}>
      <div className="rrb-plate">
        <div className="rrb-cluster">
          <BinnacleDial
            to="/roadrunner/readings"
            value={read.hours.value}
            figure={read.hours.figure}
            label={read.hours.label}
            tone={read.hours.tone}
            danger="start"
          />

          <div className="rrb-centre">
            <button
              type="button"
              className="rrb-badge"
              onClick={sound}
              aria-label={t('Play the engine')}
              title={t('Play the engine')}
            >
              <span className="rrb-badge-v">V8</span>
              <span className="rrb-badge-16">16</span>
            </button>
            <div className="rrb-odo">
              <span className="rrb-odo-figure">{read.owed.paid}</span>
              <span className="rrb-odo-label">{t('paid in')}</span>
            </div>
          </div>

          <BinnacleDial
            to="/roadrunner/book"
            value={read.owed.value}
            figure={read.owed.figure}
            label={read.owed.label}
            tone={read.owed.tone}
            danger="end"
          />
        </div>

        {read.next ? (
          <Link to="/roadrunner/trucks" className="rrb-next" data-tone={read.next.tone}>
            <span className="rrb-next-name">{read.next.name}</span>
            <span className="rrb-next-when">{read.next.when}</span>
          </Link>
        ) : null}

        {soundError ? (
          <p role="alert" className="rrb-error">
            {soundError}
          </p>
        ) : null}
      </div>
    </section>
  );
}