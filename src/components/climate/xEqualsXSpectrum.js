// Selected neutral-atom lines, rounded to 0.1 nm, at rest in air (NIST).
export const SPECTRA = {
  hydrogen: { name: 'Hydrogen', symbol: 'H', lines: [410.2, 434.0, 486.1, 656.3], source: 'https://physics.nist.gov/PhysRefData/Handbook/Tables/hydrogentable2.htm' },
  sodium: { name: 'Sodium', symbol: 'Na', lines: [589.0, 589.6], source: 'https://physics.nist.gov/PhysRefData/Handbook/Tables/sodiumtable2.htm' },
};
export const spectrumPosition = (nm) => (nm - 380) / 370 * 100;
// Display approximation, not a calibrated colour measurement.
export function spectrumColour(nm) {
  const channels = nm < 440 ? [(440 - nm) / 60, 0, 1] : nm < 490 ? [0, (nm - 440) / 50, 1] : nm < 510 ? [0, 1, (510 - nm) / 20] : nm < 580 ? [(nm - 510) / 70, 1, 0] : nm < 645 ? [1, (645 - nm) / 65, 0] : [1, 0, 0];
  const edge = nm < 420 ? .35 + .65 * (nm - 380) / 40 : nm > 700 ? .35 + .65 * (750 - nm) / 50 : 1;
  return `rgb(${channels.map((v) => Math.round(255 * Math.pow(Math.max(0, v * edge), .8))).join(', ')})`;
}
export const spectrumGradient = `linear-gradient(90deg, ${[380, 410, 440, 470, 490, 510, 550, 580, 610, 645, 700, 750].map((nm) => `${spectrumColour(nm)} ${spectrumPosition(nm)}%`).join(', ')})`;