import React, { useState } from 'react';
import XEqualsXTollPlot from '@/components/climate/XEqualsXTollPlot';
import { tollRemaining, tollPercent } from '@/components/climate/xEqualsXToll';

export default function XEqualsXMathsRows() {
  const [rate, setRate] = useState(1);
  const [passes, setPasses] = useState(20);
  const result = tollRemaining(rate, passes);
  return (
    <figure className="covenant-maths-comparison">
      <div className="covenant-toll-controls">
        <div className="covenant-toll-control">
          <label htmlFor="toll-rate">Toll per pass <output htmlFor="toll-rate" translate="no">{rate}%</output></label>
          <input id="toll-rate" type="range" min="0" max="30" step="1" value={rate} onChange={(event) => setRate(Number(event.target.value))} aria-valuetext={`${rate} percent per pass`} />
        </div>
        <div className="covenant-toll-control">
          <label htmlFor="toll-passes">Number of passes <output htmlFor="toll-passes" translate="no">{passes}</output></label>
          <input id="toll-passes" type="range" min="0" max="100" step="1" value={passes} onChange={(event) => setPasses(Number(event.target.value))} aria-valuetext={`${passes} passes`} />
        </div>
      </div>
      <div className="covenant-toll-result">
        <output htmlFor="toll-rate toll-passes" aria-live="polite"><strong translate="no">{tollPercent(result)}</strong><span>left after {passes} {passes === 1 ? 'pass' : 'passes'}</span></output>
        <div className="covenant-toll-baseline"><b>Nothing taken: 100%</b><span>The dashed line stays whole.</span></div>
      </div>
      <XEqualsXTollPlot rate={rate} passes={passes} />
      <figcaption>Passes along the bottom. The red point is the setting above; the curve shows all 100 passes.</figcaption>
    </figure>
  );
}