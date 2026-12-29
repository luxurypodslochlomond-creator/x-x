import React from 'react';
import MotorDrawing from '@/components/roadrunner/front/MotorDrawing';
import LineDrawing from '@/components/roadrunner/front/LineDrawing';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE PAIRING ──────────────────────────────────────────────────────────────
// Two drawings, one seam. On the left the motor, on the right the line her work runs
// on, both in the same weight of line — so the first thing anybody meets is the thing
// this book is: a machine and the record of what it did. Neither half is decoration for
// the other, and neither could be swapped for a stock picture.
//
// The motor is still the door to her sound, because the one thing a picture of a 16-litre
// V8 can honestly offer is the noise it makes.
export default function PairingPlate({ onSound, running }) {
  const { t } = useRoadrunnerLanguage();

  return (
    <div className="rrf-pairing">
      <button
        type="button"
        className="rrf-pairing-motor"
        onClick={onSound}
        aria-label={t('Play the engine')}
        title={t('Play the engine')}
      >
        <MotorDrawing running={running} />
        <span className="rrf-pairing-cap">
          <span>{t('the motor')}</span>
          <span>{t('tap her to hear it')}</span>
        </span>
      </button>

      <div className="rrf-pairing-line">
        <LineDrawing />
        <span className="rrf-pairing-cap">
          <span>{t('the line')}</span>
          <span>{t('one job, to paid')}</span>
        </span>
      </div>
    </div>
  );
}