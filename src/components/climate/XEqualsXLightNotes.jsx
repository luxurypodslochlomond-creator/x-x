import React from 'react';

export default function XEqualsXLightNotes() {
  return (
    <details className="covenant-light-notes">
      <summary>What is real here?</summary>
      <div>
        <p>The line positions come from NIST, rounded to 0.1 nanometres. These are selected lines of neutral hydrogen and sodium, not their complete spectra. Sodium’s two yellow lines are too close to separate at this scale; use their numbered buttons to select each one.</p>
        <p>Absorption removes photons at particular wavelengths; emission adds light at those wavelengths. The illustration changes between those two views. It is not a telescope feed or a measurement of this screen.</p>
        <p>The frequency and photon-energy readouts use the vacuum relations ν = c/λ and E = hν. Because the reference wavelengths are measured in air, these readouts are approximate. Colours, line widths and brightness are illustrative.</p>
        <p>An absorbed photon is gone; its energy is transferred to matter. Energy conservation does not mean that photons are conserved.</p>
        <a href="https://science.nasa.gov/mission/webb/science-overview/science-explainers/spectroscopy-101-how-absorption-and-emission-spectra-work/" target="_blank" rel="noopener noreferrer">NASA · how spectra work ↗</a>
      </div>
    </details>
  );
}