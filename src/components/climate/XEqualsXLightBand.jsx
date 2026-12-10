import React from 'react';
import XEqualsXSpectrum from '@/components/climate/XEqualsXSpectrum';
import XEqualsXLightNotes from '@/components/climate/XEqualsXLightNotes';
import '@/components/climate/x-equals-x-light.css';

export default function XEqualsXLightBand() {
  return (
    <section id="the-light" className="covenant-light" aria-labelledby="light-heading">
      <div className="covenant-light-inner">
        <div className="covenant-light-intro">
          <p className="covenant-kicker">The physics</p>
          <h2 id="light-heading">Read the light.</h2>
          <p className="covenant-light-lead">Hydrogen and sodium leave different patterns in light. Switch between them. Drag to inspect a wavelength.</p>
        </div>
        <XEqualsXSpectrum />
        <p className="covenant-light-limit">Spectroscopy identifies matter. It does not prove equal dignity. The connection to this record is the method: show what can be checked.</p>
        <XEqualsXLightNotes />
      </div>
    </section>
  );
}