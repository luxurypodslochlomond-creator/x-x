import { RR } from './roadrunnerBrand';

export const mono = 'ui-monospace, SFMono-Regular, Menlo, monospace';

// The ticket's voice: narrow, heavy, all capitals. A road ticket is a document, not a
// letter, and it is set the way freight paperwork has always been set.
export const condensed = '"Arial Narrow", "Roboto Condensed", "Helvetica Neue", Arial, sans-serif';

export const label = {
  fontFamily: mono,
  fontSize: 10,
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  color: RR.amberDim,
};

// 16px, not 14: anything smaller makes a phone zoom the whole page the moment a driver
// taps a rate, and then he is reading his own invoice sideways.
export const field = {
  width: '100%',
  background: 'rgba(255,255,255,0.06)',
  border: `1px solid ${RR.steel}`,
  borderRadius: 3,
  padding: '9px 10px',
  color: RR.bone,
  fontSize: 16,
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

export const btnQuiet = { ...btn, border: '1px solid rgba(255,255,255,0.18)', color: RR.dim };