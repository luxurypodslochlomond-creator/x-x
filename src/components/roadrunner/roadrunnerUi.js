import { RR } from '@/components/roadrunner/roadrunnerSurface';

export const mono = 'ui-monospace, SFMono-Regular, Menlo, monospace';

// The ticket's voice: narrow, heavy, all capitals. A road ticket is a document, not a
// letter, and it is set the way freight paperwork has always been set.
// ── BARLOW CONDENSED FIRST, AND THE REASON IS A PHONE ─────────────────────────
// This stack used to open with Arial Narrow, which ships on Windows and not on iOS. On an
// iPhone the browser walked past it, past Roboto Condensed, and landed on Helvetica Neue —
// a wide face. So the book's whole ticket voice, every heading and every figure, was only
// narrow on a desktop. Barlow Condensed is loaded by the app on purpose (index.html) and is
// the same face on every device, so it goes first and Arial Narrow becomes the fallback it
// always should have been.
export const condensed = '"Barlow Condensed", "Arial Narrow", "Roboto Condensed", "Helvetica Neue", Arial, sans-serif';

// Eleven, not ten. A ten-pixel label in a cabin is a label a man leans in to read, and the
// whole point of the book is that it is read at a glance and not studied.
export const label = {
  fontFamily: mono,
  fontSize: 11,
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  color: RR.amberDim,
};

// ── A FIELD IS A RULED LINE, NOT A BOX ────────────────────────────────────────
// Every input in the book was a grey rounded rectangle with a thin border — the same
// control as every web form on the internet, sat under a masthead drawn as a truck.
// That is what made the inside of the book feel like a form wearing a theme.
//
// So a field is now a line you write on: no box, no fill, a single amber rule under it,
// set in the ticket's own narrow capitals. Which is what freight paperwork has always
// been — a printed form with a line for the figure — and it means the page reads as
// something off the road even with twenty inputs on it.
//
// 16px, not 14: anything smaller makes a phone zoom the whole page the moment a driver
// taps a rate, and then he is reading his own invoice sideways.
export const field = {
  width: '100%',
  background: 'transparent',
  border: 'none',
  borderBottom: `1px solid rgb(var(--rr-ui-accent) / .42)`,
  borderRadius: 0,
  padding: '7px 2px',
  color: RR.bone,
  fontFamily: condensed,
  fontSize: 16,
  letterSpacing: '0.04em',
  outline: 'none',
  boxShadow: 'inset 0 -10px 14px -14px rgb(var(--rr-ui-accent) / .2)',
};

// The same ruled line, cut for the record's paper: ink on a warm sheet, an ember rule
// under it rather than an amber one, because amber on paper is a colour that cannot be
// read. Used by the papers, which stand on paper now like every room but the book.
export const fieldPaper = {
  width: '100%',
  background: 'rgba(255,255,255,0.66)',
  border: `1px solid ${RR.hair}`,
  borderBottom: `1px solid ${RR.birdEmber}`,
  borderRadius: 2,
  padding: '9px 11px',
  color: RR.ink,
  fontFamily: condensed,
  fontSize: 16,
  letterSpacing: '0.03em',
  outline: 'none',
};

export const panel = {
  background: RR.panel,
  border: `1px solid ${RR.steel}`,
  borderRadius: 6,
};

export const btn = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  borderRadius: 4,
  padding: '9px 16px',
  fontSize: 13,
  fontWeight: 700,
  cursor: 'pointer',
  border: `1px solid ${RR.steel}`,
  background: 'transparent',
  color: RR.bone,
};

export const btnAmber = { ...btn, background: RR.amber, borderColor: RR.amber, color: RR.cab };

export const btnQuiet = { ...btn, border: `1px solid ${RR.steel}`, color: RR.dim };