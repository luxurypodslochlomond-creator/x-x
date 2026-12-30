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

// ── THE SAME GROUND, IN THE SHAPE THE REST OF THE BOOK READS ─────────────────
// Brian, 30 December, looking at the reading room beside the cab: "why other pages not feel
// coolasfuck like the first screen shot". The fault was the ground, not the drawing: the cab is
// inked dark and every other room is on the record's paper, so the one screen that feels like a
// machine sat beside a screen that felt like a form.
//
// The reading room is the same instrument as the cab — a man opens it in the same posture, in
// the same dark, before he pulls out — so it now takes the driver's own choice of ground rather
// than the shell's paper. It needed no rewrite to do it: every page in this product is inked
// through the --record-* tokens, which are RGB channels read as rgb(var(--token)), so declaring
// six numbers on one wrapper re-inks the whole room. The values are lifted from GROUNDS above
// rather than typed again, so the two screens can never drift apart.
const hex = (value) => {
  const n = parseInt(value.slice(1), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
};

// Bone at .74 over the cab's ground, and the record's own muted ink on paper — worked out once
// here so no page has to do the arithmetic.
const DIM = { cab: '185 183 179', paper: '107 98 88' };

export const groundVars = (ground) => ({
  background: ground.bg,
  color: ground.ink,
  minHeight: '100%',
  '--record-ink': hex(ground.ink),
  '--record-muted': DIM[ground.key] || DIM.cab,
  '--record-paper': hex(ground.panel),
  '--record-bone': hex(ground.panel),
  '--record-red': hex(ground.stop),
  '--record-ochre': hex(ground.accent),
  '--record-botanical': hex(ground.good),
});