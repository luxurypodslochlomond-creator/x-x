import React from 'react';
import { SPECTRA } from '@/components/climate/xEqualsXSpectrum';

export default function XEqualsXLightControls({ element, mode, onElement, onMode }) {
  return (
    <div className="covenant-light-controls">
      <fieldset>
        <legend>Element</legend>
        {Object.entries(SPECTRA).map(([key, item]) => (
          <label key={key}>
            <input type="radio" name="spectrum-element" value={key} checked={element === key} onChange={() => onElement(key)} />
            <span>{item.name}</span>
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend>View</legend>
        {['emission', 'absorption'].map((key) => (
          <label key={key}>
            <input type="radio" name="spectrum-view" value={key} checked={mode === key} onChange={() => onMode(key)} />
            <span>{key === 'emission' ? 'Emission' : 'Absorption'}</span>
          </label>
        ))}
      </fieldset>
    </div>
  );
}