// ── TWO GROUNDS, ONE INSTRUMENT ───────────────────────────────────────────────
// The cab is the only screen in this product that is read at four in the morning with the
// window open and a queue behind the wagon, so its ground is the driver's choice and not a
// theme: dark cab for a man who wants the glass quiet, paper for a man standing in daylight
// who cannot read white on black through the glare.
//
// The values are declared here rather than borrowed from the product's tokens because those
// tokens change under the handset (see the 759px block in index.css), and a toggle that only
// works on a laptop is not a toggle. Two sets, named, so nothing on this screen can drift.
export const GROUNDS = {
  cab: {
    key: 'cab',
    bg: '#100E17',
    panel: '#191624',
    ink: '#F5F2EA',
    dim: 'rgba(245,242,234,0.74)',
    faint: 'rgba(245,242,234,0.5)',
    rule: '#332E45',
    accent: '#FFB020',
    good: '#8CF0C2',
    stop: '#FF5A4E',
  },
  paper: {
    key: 'paper',
    bg: '#F4EFE4',
    panel: '#FFFDF8',
    ink: '#1A1612',
    dim: 'rgba(26,22,18,0.76)',
    faint: 'rgba(26,22,18,0.55)',
    rule: '#DED8C9',
    accent: '#8C5A1E',
    good: '#336B38',
    stop: '#B3261E',
  },
};

export const GROUND_KEY = 'roadrunner:cab:ground';

export const groundOf = (mode) => GROUNDS[mode] || GROUNDS.cab;