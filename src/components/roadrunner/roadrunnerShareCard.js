import { RR } from './roadrunnerBrand';
import { condensed, mono } from './roadrunnerUi';

// ── THE CARD ─────────────────────────────────────────────────────────────────
// One picture a haulier can put in a message, drawn on a canvas so what leaves the
// phone is a single sharp image and not a screenshot with the browser round it.
//
// It is the road at four in the morning: the marker lights along the top, the bird
// lit, and the tarmac running away to a lamp on the horizon. Nothing else. Every
// line of type on it is something the book actually does, because a card that
// promises more than the tool delivers is the one kind of advertising this product
// cannot afford — the man reading it is the man who would find out.
export const CARD_W = 1080;
export const CARD_H = 1350;

// ── THE ADDRESS GOES IN THE WORDS ────────────────────────────────────────────
// The card is a picture, and a picture cannot be tapped. So the message that
// travels with it carries the book's own address on its own line, where every
// messaging app turns it into a link — otherwise the man receiving the card is
// looking at a photograph of a product he has no way of opening.
export const SHARE_TEXT = [
  'Roadrunner — the book, the papers and the money.',
  'Every load priced, out as a PDF.',
  'https://cb51.io/roadrunner',
].join('\n');

// The bird, exactly as it is drawn on the badge, so the mark on the card is the same
// bird as the one on the ticket. Kept here as path data because a canvas cannot
// render JSX.
const BIRD_FILL = [
  'M-8 0 L-54 -30 L-46 -34 L-58 -33 L-47 -25 L-55 -20 L-10 6 Z',
  'M4 3 m-24 0 a24 11 0 1 0 48 0 a24 11 0 1 0 -48 0',
  'M17 -3 Q33 -18 35 -33 L46 -29 Q42 -9 25 7 Z',
  'M39 -35 m-7.4 0 a7.4 7.4 0 1 0 14.8 0 a7.4 7.4 0 1 0 -14.8 0',
  'M35 -41 L27 -55 L41 -45 Z',
  'M45 -38 L69 -32 L45 -28 Z',
];
const BIRD_STROKE = ['M5 12 L11 35 L23 39', 'M1 12 L-4 33 L9 43'];

// Canvas has no letter-spacing, and tracking is half of what makes this type look
// like a sign rather than a heading. So the letters are placed one at a time.
function spaced(ctx, text, x, y, spacing, align = 'left') {
  const chars = [...text];
  const widths = chars.map((c) => ctx.measureText(c).width);
  const total = widths.reduce((sum, w) => sum + w + spacing, 0) - spacing;
  let cursor = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
  chars.forEach((c, i) => {
    ctx.fillText(c, cursor, y);
    cursor += widths[i] + spacing;
  });
  return total;
}

const stamp = () =>
  new Date()
    .toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    .toUpperCase();

export function drawRoadrunnerCard() {
  const canvas = document.createElement('canvas');
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  const ctx = canvas.getContext('2d');
  const mid = CARD_W / 2;

  // ── THE CAB ──
  const sky = ctx.createLinearGradient(0, 0, 0, CARD_H);
  sky.addColorStop(0, '#0C0A14');
  sky.addColorStop(0.5, RR.slate);
  sky.addColorStop(1, RR.cab);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  // ── THE LAMP ON THE HORIZON ──
  // A truck stop you will never reach, which is the whole feeling of a road at night.
  const horizon = 1010;
  const lamp = ctx.createRadialGradient(mid, horizon, 0, mid, horizon, 660);
  lamp.addColorStop(0, 'rgba(255,176,32,0.34)');
  lamp.addColorStop(0.4, 'rgba(255,176,32,0.09)');
  lamp.addColorStop(1, 'rgba(255,176,32,0)');
  ctx.fillStyle = lamp;
  ctx.fillRect(0, horizon - 660, CARD_W, 660);

  // ── THE TARMAC ──
  ctx.beginPath();
  ctx.moveTo(mid - 22, horizon);
  ctx.lineTo(mid + 22, horizon);
  ctx.lineTo(CARD_W + 420, CARD_H);
  ctx.lineTo(-420, CARD_H);
  ctx.closePath();
  ctx.fillStyle = '#161320';
  ctx.fill();

  ctx.strokeStyle = 'rgba(255,176,32,0.34)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(mid - 22, horizon);
  ctx.lineTo(-420, CARD_H);
  ctx.moveTo(mid + 22, horizon);
  ctx.lineTo(CARD_W + 420, CARD_H);
  ctx.stroke();

  // ── THE CENTRE LINE, RUNNING AWAY ──
  for (let i = 0; i < 12; i += 1) {
    const t0 = Math.pow(i / 12, 1.85);
    const t1 = Math.pow((i + 0.42) / 12, 1.85);
    const y0 = horizon + t0 * (CARD_H - horizon);
    const y1 = horizon + t1 * (CARD_H - horizon);
    const w0 = 2 + t0 * 13;
    const w1 = 2 + t1 * 13;
    ctx.beginPath();
    ctx.moveTo(mid - w0, y0);
    ctx.lineTo(mid + w0, y0);
    ctx.lineTo(mid + w1, y1);
    ctx.lineTo(mid - w1, y1);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,194,74,0.8)';
    ctx.fill();
  }

  // ── THE MARKER LIGHTS ──
  for (let i = 0; i < 9; i += 1) {
    ctx.beginPath();
    ctx.arc(96 + i * ((CARD_W - 192) / 8), 52, 5, 0, Math.PI * 2);
    ctx.fillStyle = RR.neon;
    ctx.shadowColor = RR.glow;
    ctx.shadowBlur = 22;
    ctx.fill();
  }
  ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(255,176,32,0.22)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 92);
  ctx.lineTo(CARD_W, 92);
  ctx.stroke();

  // ── THE BIRD, LIT ──
  const s = 3.6;
  ctx.save();
  ctx.translate(mid - 6 * s, 310 + 6 * s);
  ctx.scale(s, s);
  ctx.fillStyle = RR.neon;
  ctx.strokeStyle = RR.neon;
  ctx.shadowColor = 'rgba(255,176,32,0.9)';
  ctx.shadowBlur = 40;
  BIRD_FILL.forEach((d) => ctx.fill(new Path2D(d)));
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  BIRD_STROKE.forEach((d) => ctx.stroke(new Path2D(d)));
  ctx.restore();
  ctx.shadowBlur = 0;

  // ── THE SIGN ──
  ctx.textAlign = 'left';
  ctx.font = `800 80px ${condensed}`;
  ctx.fillStyle = RR.neonCore;
  ctx.shadowColor = 'rgba(255,176,32,0.9)';
  ctx.shadowBlur = 40;
  spaced(ctx, 'ROADRUNNER', mid, 600, 14, 'center');
  ctx.shadowBlur = 0;
  spaced(ctx, 'ROADRUNNER', mid, 600, 14, 'center');

  ctx.font = `500 25px ${mono}`;
  ctx.fillStyle = RR.amberDim;
  spaced(ctx, 'THE BOOK · THE PAPERS · THE MONEY', mid, 656, 5, 'center');

  ctx.strokeStyle = RR.steel;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(120, 712);
  ctx.lineTo(CARD_W - 120, 712);
  ctx.stroke();

  // ── WHAT IT ACTUALLY DOES ──
  // Two lines, not four. A card is read at arm's length in a message thread, and the
  // third and fourth line of a description is where a man stops reading. Both of these
  // are things you can go and check in the book.
  const lines = [
    'Every load, priced. Out as a PDF.',
    'The POD, the CMR, the ticket · kept on the job.',
  ];
  ctx.font = `400 27px ${mono}`;
  ctx.fillStyle = RR.dim;
  ctx.textAlign = 'center';
  lines.forEach((line, i) => ctx.fillText(line, mid, 786 + i * 46));
  ctx.textAlign = 'left';

  // ── THE FOOT ──
  const scrim = ctx.createLinearGradient(0, 1120, 0, CARD_H);
  scrim.addColorStop(0, 'rgba(8,7,12,0)');
  scrim.addColorStop(1, 'rgba(8,7,12,0.96)');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 1120, CARD_W, CARD_H - 1120);

  ctx.strokeStyle = 'rgba(255,176,32,0.2)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 1232);
  ctx.lineTo(CARD_W, 1232);
  ctx.stroke();

  // The address is printed on the picture as well as in the words, because the picture
  // is what survives a screenshot, a forward, or a message app that strips the caption.
  ctx.font = `500 22px ${mono}`;
  ctx.fillStyle = RR.amberDim;
  ctx.fillText('cb51.io/roadrunner', 96, 1290);
  ctx.textAlign = 'right';
  ctx.fillStyle = RR.faint;
  ctx.fillText(stamp(), CARD_W - 96, 1290);
  ctx.textAlign = 'left';

  return canvas;
}