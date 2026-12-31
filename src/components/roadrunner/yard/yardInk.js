// ── THE YARD'S INK ────────────────────────────────────────────────────────────
// The board is read in an office at night and on a phone in a lay-by, so it is an instrument
// and not a page: a dark plate, one lit figure, and rows that can be read from a step back.
//
// The colours are literal rather than theme tokens on purpose. The rest of the book flips to
// cream on a handset, and a board that turns into a document on the one device a driver holds
// is exactly the fault this file exists to stop. The Cab is dark at every size; the yard is
// the same instrument seen from the other end, so it is dark at every size too.
export const YARD = {
  cab: '#08070c',
  slate: '#100e17',
  panel: '#191624',
  steel: '#332e45',
  ink: '#f5f2ea',
  dim: 'rgba(245, 242, 234, .78)',
  faint: 'rgba(245, 242, 234, .52)',
  amber: '#ffb020',
  amberDim: '#c9902f',
  good: '#8cf0c2',
  stop: '#ff5a78',
  warn: '#ffb020',
};

export const plateFont = "'Barlow Condensed', 'Arial Narrow', 'Roboto Condensed', Arial, sans-serif";
export const numberFont = "ui-monospace, 'SF Mono', Menlo, Consolas, monospace";
export const workFont = "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

export const label = {
  fontFamily: numberFont,
  fontSize: 9.5,
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  color: YARD.faint,
  margin: 0,
  lineHeight: 1.5,
};

export const small = {
  fontFamily: numberFont,
  fontSize: 10,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  lineHeight: 1.6,
  margin: 0,
};

export const plate = {
  background: YARD.panel,
  border: `1px solid ${YARD.steel}`,
  borderRadius: 2,
  padding: 16,
};

export const card = {
  background: YARD.panel,
  border: `1px solid ${YARD.steel}`,
  borderRadius: 2,
  padding: 14,
};

export const primary = {
  width: '100%',
  background: YARD.amber,
  color: '#12130f',
  border: 0,
  borderRadius: 2,
  padding: '15px 16px',
  fontFamily: plateFont,
  fontSize: 15,
  fontWeight: 700,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  cursor: 'pointer',
};

export const quiet = {
  width: '100%',
  background: 'transparent',
  color: YARD.dim,
  border: `1px solid ${YARD.steel}`,
  borderRadius: 2,
  padding: '12px 14px',
  fontFamily: numberFont,
  fontSize: 10,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  cursor: 'pointer',
};

export const field = {
  width: '100%',
  marginTop: 6,
  background: YARD.cab,
  color: YARD.ink,
  border: `1px solid ${YARD.steel}`,
  borderRadius: 2,
  padding: '14px 12px',
  fontSize: 16,
  fontFamily: workFont,
  outline: 'none',
};