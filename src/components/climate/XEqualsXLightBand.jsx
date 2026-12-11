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
          <p className="covenant-light-lead">This is the one part of the page anybody can check without trusting us. Hydrogen and sodium each leave their own lines in light — the way a star’s make-up is read from a distance nobody will ever cross. Switch between them. Drag the light.</p>
        </div>
        <XEqualsXSpectrum />
        <p className="covenant-light-limit">Spectral lines are evidence of a material’s composition, not evidence of anyone’s worth. The connection is a method: show what can be observed, and let others check it.</p>
        <XEqualsXLightNotes />
      </div>
    </section>
  );
}