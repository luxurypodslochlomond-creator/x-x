// ROADRUNNER — the amber that runs in front of the cab.
// One place for the brand, so the screen and the paper can never drift apart.
//
// The first pass was too dark to read: the labels were a brown (#8A5C00) sitting on
// near-black, which is a contrast of almost nothing, and the page itself was one step
// off pure black. A cab at night is dark but it is never unlit — the marker lights are
// on, the dash is lit, and you can read the gauges. That is what this is now.
export const RR = {
  amber: '#FFB020', // marker lights, the thing you actually see
  amberDim: '#C9902F', // a label you can read on a dark surface
  amberGlow: 'rgba(255,176,32,0.16)',

  cab: '#0B0C0E', // the deepest bands only — masthead, the sheet's head and total
  slate: '#171A20', // the page, lifted off black
  panel: '#1F242C', // cards, fields, anything that sits on the page
  steel: '#3A424D', // borders you can actually see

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
  signRed: '#C1121F',
  signWhite: '#F5F2EA',

  dim: 'rgba(245,242,234,0.72)',
  faint: 'rgba(245,242,234,0.52)',
};