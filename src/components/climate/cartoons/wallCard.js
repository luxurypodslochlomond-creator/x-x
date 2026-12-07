import { cardWords, cardTongueIsRightToLeft } from '@/components/climate/cardTongue';
import { recordAddress } from '@/components/climate/recordAddress';
import cartoonImageSource from '@/components/climate/cartoons/cartoonImageSources';

// ── THE WALL'S OWN CARD ───────────────────────────────────────────────────────
// There was a card for one drawing, and a card for the invitation, and nothing that showed
// the wall itself. So the one picture that would answer "what is this?" in a single glance —
// a wall of climate cartoons, every one credited — did not exist, and a link sent into a
// chat arrived as a domain name and a story about a room nobody could picture.
//
// This is the wall's card: nine of the drawings as they stand, each whole inside its frame,
// each with the hand that made it, and the count the wall can actually prove. It is drawn in
// the browser on the reader's own device: making a card sends nothing anywhere.
//
// The record's own furniture is read in the tongue the reader has already picked — the same
// cached dictionary the invitation and the drawings' cards use. The artists' names are not
// translated, and neither is the address: a name is not a word to be swapped, and an address
// that has been translated cannot be typed.

const W = 1080;
const H = 1350;
const PAD = 56;
const COLS = 3;
const GAP = 18;
const ART_H = 225;
const NAME_H = 30;
const GRID_TOP = 300;
const FOOTER_TOP = H - 170;
const CELL_W = Math.floor((W - PAD * 2 - GAP * (COLS - 1)) / COLS);

const PAPER = '#f4efe4';
const BONE = '#efe7d6';
const INK = '#141210';
const SIGNAL = '#b3261e';
const MARK = '#cc2d2a';
const MUTED = '#6b6258';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
const SERIF = '"Source Serif 4", Georgia, "Times New Roman", serif';

const WORDS = {
  eyebrow: 'DRAWN BY HAND · GIVEN TO THE RECORD',
  title: 'The people’s pages.',
  count: 'DRAWINGS ON THE WALL',
  note: 'EVERY ONE WITH THE NAME OF THE HAND THAT MADE IT',
};

function loadImage(src) {
  return new Promise((resolve) => {
    if (!src) { resolve(null); return; }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

// A drawing sits whole inside its frame. Never cropped: a cartoon trimmed to a square is a
// joke with its last panel missing, and this card exists to show the work, not to tile it.
function drawWhole(ctx, img, x, y, w, h) {
  const scale = Math.min(w / img.width, h / img.height);
  const dw = img.width * scale;
  const dh = img.height * scale;
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
}

function fitText(ctx, text, maxWidth) {
  const line = String(text || '');
  if (ctx.measureText(line).width <= maxWidth) return line;
  let cut = line;
  while (cut.length > 1 && ctx.measureText(`${cut}…`).width > maxWidth) cut = cut.slice(0, -1);
  return `${cut}…`;
}

export async function buildWallCard(entry = {}) {
  const cartoons = (entry.cartoons || []).filter((c) => c && cartoonImageSource(c)).slice(0, COLS * 3);
  const link = recordAddress('/ClimateCartoons');
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (cardTongueIsRightToLeft()) ctx.direction = 'rtl';

  try {
    await Promise.all([
      document.fonts.load(`400 76px ${SERIF}`),
      document.fonts.load(`700 20px ${MONO}`),
    ]);
  } catch { /* the system faces still read fine */ }

  const [words, images] = await Promise.all([
    cardWords(Object.values(WORDS)),
    Promise.all(cartoons.map((c) => loadImage(cartoonImageSource(c)))),
  ]);
  const t = (line) => words[line] || line;

  // Paper, and the record's cold scanline grain.
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(20,18,16,0.035)';
  for (let y = 0; y < H; y += 3) ctx.fillRect(0, y, W, 1);

  // The record's red bar across the top and a hairline of it down the left edge.
  ctx.fillStyle = SIGNAL;
  ctx.fillRect(0, 0, W, 10);
  ctx.fillRect(0, 10, 8, H - 10);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = MUTED;
  ctx.font = `700 19px ${MONO}`;
  ctx.fillText(t(WORDS.eyebrow), W / 2, 74);

  ctx.fillStyle = INK;
  ctx.font = `400 82px ${SERIF}`;
  ctx.fillText(t(WORDS.title), W / 2, 170);

  ctx.strokeStyle = 'rgba(20,18,16,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(PAD, 204);
  ctx.lineTo(W - PAD, 204);
  ctx.stroke();

  // The count the wall can actually prove, printed as a number first: it is the one thing
  // on this card a reader can hold the record to.
  ctx.fillStyle = SIGNAL;
  ctx.font = `700 22px ${MONO}`;
  ctx.fillText(`${cartoons.length} · ${t(WORDS.count)}`, W / 2, 250);

  // The wall itself — each drawing whole, each name under the drawing it belongs to.
  cartoons.forEach((cartoon, i) => {
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    const x = PAD + col * (CELL_W + GAP);
    const y = GRID_TOP + row * (ART_H + NAME_H + GAP);
    const img = images[i];

    ctx.fillStyle = BONE;
    ctx.fillRect(x, y, CELL_W, ART_H);
    if (img) drawWhole(ctx, img, x, y, CELL_W, ART_H);
    ctx.strokeStyle = 'rgba(20,18,16,0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, CELL_W, ART_H);

    ctx.fillStyle = MUTED;
    ctx.font = `700 15px ${MONO}`;
    ctx.fillText(fitText(ctx, cartoon.artist_name, CELL_W), x + CELL_W / 2, y + ART_H + 22);
  });

  ctx.fillStyle = MUTED;
  ctx.font = `700 17px ${MONO}`;
  ctx.fillText(t(WORDS.note), W / 2, FOOTER_TOP - 40);

  // Footer — the address a reader can check, and the covenant.
  ctx.fillStyle = INK;
  ctx.fillRect(0, FOOTER_TOP, W, H - FOOTER_TOP);
  ctx.fillStyle = PAPER;
  ctx.font = `700 22px ${MONO}`;
  ctx.fillText(link.replace(/^https?:\/\//, ''), W / 2, FOOTER_TOP + 66);
  ctx.fillStyle = MARK;
  ctx.font = `700 26px ${MONO}`;
  ctx.fillText('x  =  x', W / 2, FOOTER_TOP + 118);
  ctx.fillStyle = 'rgba(244,239,228,0.5)';
  ctx.font = `700 15px ${MONO}`;
  ctx.fillText('CARTOONAFRICA · CAIB 2026 · BENIN CITY', W / 2, FOOTER_TOP + 152);

  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), 'image/png'));
}