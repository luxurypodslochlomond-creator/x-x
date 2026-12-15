// ROADRUNNER — the amber that runs in front of the cab.
// One place for the brand, so the screen and the paper can never drift apart.
//
// ── WHY THE PAGE IS NOT GREY ANY MORE ─────────────────────────────────────────
// The last pass was a good dark UI, and that was the problem: grey-slate with amber
// accents is every dashboard on the internet, and a man reading his book in a cab
// could feel it was a website wearing a truck hat. So the base has gone violet-black
// — the colour of an unlit cab at four in the morning, with the dash still warm — and
// the readings have gone a cold signal mint against the amber lamps. Warm and cold
// together is what a real instrument panel looks like. Grey was neither.
export const RR = {
  amber: '#FFB020', // marker lights, the thing you actually see
  amberDim: '#C9902F', // a label you can read on a dark surface
  amberGlow: 'rgba(255,176,32,0.16)',

  cab: '#08070C', // the deepest bands only — masthead, the deck, the sheet's head
  slate: '#100E17', // the page, lifted off black
  panel: '#191624', // a field, a sheet of paper's back
  steel: '#332E45', // hairlines — rules, not boxes

  // The cold side of the dash: what the instruments read in.
  signal: '#8CF0C2',
  signalDim: '#5FB894',

  paper: '#FFFFFF',
  bone: '#F5F2EA',
  ink: '#12130F',
  muted: '#6B6258',
  hair: '#DED8C9',
  saltire: '#0B4F8A',

  // ── LIT ────────────────────────────────────────────────────────────────────
  // A truck stop at night is not decorated, it is lit. The only reason you can read
  // the sign from the bypass is that it is a tube of gas. Everything "neon" on this
  // surface comes from these values and nothing else, so the wordmark, the tube under
  // the masthead and the marker lights all burn the same colour.
  neon: '#FFC24A', // the tube
  neonCore: '#FFF0C9', // the filament at its centre
  glow: 'rgba(255,176,32,0.55)',
  glowWide: 'rgba(255,176,32,0.20)',

  // ── THE SIGNS ──────────────────────────────────────────────────────────────
  // Taken off the road rather than invented: the green of a primary route, the blue
  // of a motorway, the red ring of a prohibition, and black on white for an
  // information plate. A driver reads these without ever being taught, which is the
  // whole reason to borrow them.
  signGreen: '#0B6B3A',
  signBlue: '#0B4F8A',
  // A motorway sign read at night, rather than a motorway sign in daylight. The plate
  // colour is too dark to print a figure in on a dark panel, so this is the same blue
  // lifted until it reads — used for a reading that is neither money in nor money out.
  signBlueLit: '#7FB0E8',
  signRed: '#C1121F',
  signWhite: '#F5F2EA',

  dim: 'rgba(245,242,234,0.72)',
  faint: 'rgba(245,242,234,0.52)',

  // ── THE BIRD, PAINTED FROM THE BIRD ────────────────────────────────────────
  // Zero bullshit: a greater roadrunner is not black and it is not red. It is a streaked
  // burnt-umber bird with a cream underside, black-and-white barring on the wing, a shaggy
  // crest, a bare ember-red patch of skin behind the eye, slate-blue legs and a dark tail
  // tipped white. So the yard's ink is umber, cream, ember and slate, the motor is gloss
  // black because a man who has spent money on a motor has it black, and the amber stays
  // exactly what it was: the only light. Four inks and a lamp. That is the whole palette,
  // and nothing on this surface may be a colour a bird or a bulb could not be.
  birdUmber: '#6E4A2E',
  birdCream: '#E9DCC0',
  birdEmber: '#D2451E',
  birdSlate: '#5E6C77',
  cabBlack: '#12100E',
};