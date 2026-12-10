import React, { useState } from 'react';
import XEqualsXLightControls from '@/components/climate/XEqualsXLightControls';
import { SPECTRA, spectrumPosition, spectrumColour, spectrumGradient } from '@/components/climate/xEqualsXSpectrum';

export default function XEqualsXSpectrum() {
  const [element, setElement] = useState('hydrogen');
  const [mode, setMode] = useState('emission');
  const [nm, setNm] = useState(486.1);
  const reference = SPECTRA[element];
  const chooseElement = (key) => { setElement(key); setNm(SPECTRA[key].lines[0]); };
  return (
    <figure className="covenant-spectroscope">
      <XEqualsXLightControls element={element} mode={mode} onElement={chooseElement} onMode={setMode} />
      <div className="covenant-spectrum-strip" data-mode={mode} style={{ '--spectrum-gradient': spectrumGradient }}>
        {reference.lines.map((line) => <span key={line} aria-hidden="true" className="covenant-spectral-line" style={{ left: `${spectrumPosition(line)}%`, '--spectral-colour': spectrumColour(line) }} />)}
        <span aria-hidden="true" className="covenant-spectrum-cursor" style={{ left: `${spectrumPosition(nm)}%` }} />
        <input className="covenant-spectrum-scrubber" type="range" min="380" max="750" step="0.1" value={nm} onChange={(event) => setNm(Number(event.target.value))} aria-label="Inspect a wavelength" aria-valuetext={`${nm.toFixed(1)} nanometres`} aria-describedby="spectrum-help" />
      </div>
      <div className="covenant-spectrum-scale" aria-hidden="true" translate="no">
        {[380, 500, 600, 750].map((tick) => <span key={tick} style={{ left: `${spectrumPosition(tick)}%` }}>{tick}{tick === 750 ? ' nm' : ''}</span>)}
      </div>
      <output className="covenant-spectrum-reading" aria-live="off">
        <span><strong translate="no">{nm.toFixed(1)}<small>nm</small></strong><span>Wavelength</span></span>
        <span><strong translate="no">≈{(299792.458 / nm).toFixed(1)}<small>THz</small></strong><span>Frequency</span></span>
        <span><strong translate="no">≈{(1239.841984 / nm).toFixed(2)}<small>eV</small></strong><span>Photon energy</span></span>
      </output>
      <div className="covenant-spectral-presets">
        <span>Lines (nm)</span>
        {reference.lines.map((line) => <button type="button" key={line} onClick={() => setNm(line)} aria-pressed={Math.abs(nm - line) < .05} aria-label={`Select ${reference.name} line at ${line.toFixed(1)} nanometres`}><span translate="no">{line.toFixed(1)}</span></button>)}
      </div>
      <figcaption id="spectrum-help">Drag across the light, or use arrow keys. Selected reference lines, not a live measurement. Colours illustrative. <a href={reference.source} target="_blank" rel="noopener noreferrer">NIST · {reference.name.toLowerCase()} wavelengths ↗</a></figcaption>
    </figure>
  );
}