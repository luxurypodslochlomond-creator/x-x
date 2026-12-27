import { RR as paint } from '@/components/roadrunner/roadrunnerBrand';

// Screen-only colours. Artwork, lamps and printable documents keep the literal paint palette.
export const RR = {
  ...paint,
  cab: 'rgb(var(--rr-ui-cab))',
  slate: 'rgb(var(--rr-ui-bg))',
  panel: 'rgb(var(--rr-ui-panel))',
  steel: 'rgb(var(--rr-ui-rule))',
  bone: 'rgb(var(--rr-ui-ink))',
  dim: 'rgb(var(--rr-ui-ink) / .76)',
  faint: 'rgb(var(--rr-ui-ink) / .64)',
  amber: 'rgb(var(--rr-ui-accent))',
  amberDim: 'rgb(var(--rr-ui-label))',
  neon: 'rgb(var(--rr-ui-accent))',
  signal: 'rgb(var(--rr-ui-good))',
  signalDim: 'rgb(var(--rr-ui-good-muted))',
  signBlueLit: 'rgb(var(--rr-ui-blue))',
  onAccent: 'rgb(var(--rr-ui-on-accent))',
};

export const statusInk = {
  red: 'rgb(var(--rr-ui-stop))',
  amber: 'rgb(var(--rr-ui-warning))',
  green: 'rgb(var(--rr-ui-good-muted))',
  off: 'rgb(var(--rr-ui-ink) / .64)',
};