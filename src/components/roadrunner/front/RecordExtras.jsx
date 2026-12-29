import React, { useState } from 'react';
import CrossingBand from '@/components/roadrunner/papers/CrossingBand';
import HazardsPlate from '@/components/roadrunner/HazardsPlate';
import FrontPlate from '@/components/roadrunner/front/FrontPlate';
import FrontPainting from '@/components/roadrunner/front/FrontPainting';
import RoadrunnerWave from '@/components/roadrunner/RoadrunnerWave';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function RecordExtras() {
  const { t } = useRoadrunnerLanguage();
  const [crossing, setCrossing] = useState(false);
  const [motor, setMotor] = useState(false);
  return (
    <div className="rr-record-extras">
      <details onToggle={(event) => setCrossing(event.currentTarget.open)}>
        <summary>{t('Crossing papers & road hazards')}<span className="rr-record-unfold" aria-hidden="true" /></summary>
        {crossing && <div className="rr-record-extra-content"><CrossingBand /><HazardsPlate /></div>}
      </details>
      <details onToggle={(event) => setMotor(event.currentTarget.open)}>
        <summary>{t('The truck & the wave')}<span className="rr-record-unfold" aria-hidden="true" /></summary>
        {motor && <div className="rr-record-extra-content"><FrontPainting /><FrontPlate /><RoadrunnerWave /></div>}
      </details>
      <p className="rr-record-note">{t('Saved in this browser. Not yet a shared fleet book.')}</p>
    </div>
  );
}