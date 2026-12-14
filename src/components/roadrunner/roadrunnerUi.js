import { RR } from './roadrunnerBrand';

export const mono = 'ui-monospace, SFMono-Regular, Menlo, monospace';

export const label = {
  fontFamily: mono,
  fontSize: 10,
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  color: RR.amberDim,
};

export const field = {
  width: '100%',
  background: 'rgba(255,255,255,0.04)',
  border: `1px solid ${RR.steel}`,
  borderRadius: 4,
  padding: '8px 10px',
  color: RR.bone,
  fontSize: 14,
  outline: 'none',
};

export const panel = {
  background: RR.cab,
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

export const btnQuiet = { ...btn, border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(245,242,234,0.72)' };