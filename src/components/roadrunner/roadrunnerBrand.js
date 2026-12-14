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

  dim: 'rgba(245,242,234,0.72)',
  faint: 'rgba(245,242,234,0.52)',
};