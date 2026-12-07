// ── THE STONEYMOLLAN CARD ──
// The page leaves a phone the way a record page does: as a picture that already
// carries the name, the road, the distance and the one fact worth passing on, so it
// never travels as a screenshot with its link cut off.
//
// Drawn on the reader's own device — nothing of theirs leaves it, and no picture
// needs a server. Set down the middle like the page it came from.
//
// A canvas cannot read a CSS token, so the record's numbers are copied here. Change
// one, change all four: src/index.css owns them.

import { STONEYMOLLAN_MARK, MARK_CREDIT } from './mark';
import { cardWords, cardTongueIsRightToLeft } from '@/components/climate/cardTongue';

// ── THE CARD SPEAKS THE READER'S TONGUE ────────────────────────────────────────
// The tongue door is already on the hill's masthead, so a reader who chose Wolof on the
// page has already chosen it for the picture they send on. Every line the card draws is
// now read in that tongue where the tongue has it, through the same cached dictionary the
// record's other cards use — so a card made on this hill and a card made in the cartoon
// room speak with one voice, and a card forwarded into a chat in Lagos or New Delhi is
// legible there.
//
// Three things are never translated: the hill's own name, the hand that drew the mark, and
// the address a reader can check. A place is not a word to be swapped, and a name on a
// picture is the whole point of the picture.
const WORDS = {
  over: 'OVER LOCH LOMOND',
  route: 'BALLOCH → CARDROSS · 6.75 KM · OVER THE MUIR',
  ways: 'JOHN MUIR WAY, SECTION 1 · THREE LOCHS WAY',
  lead: 'Mist, beeches, and the whole loch beneath you.',
  body: 'A morning walk on the John Muir Way, straight off our own drive · hillside cabins at the top of it · the whole length of the loch to Ben Lomond',
};

const W = 1080;
const H = 1350;

const PAPER = '#f4efe4';
const INK = '#141210';
const SIGNAL = '#b3261e';
const MARK = '#cc2d2a';
const MUTED = '#6b6258';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
const SERIF = '"Source Serif 4", Georgia, "Times New Roman", serif';

const PAD = 64;
const MAXW = W - PAD * 2;
const FOOTER_TOP = H - 170;

function wrapLines(ctx, text, maxWidth, maxLines) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';

  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth || !line) {
      line = test;
      continue;
    }
    lines.push(line);
    if (lines.length === maxLines) return lines;
    line = word;
  }
  if (line && lines.length < maxLines) lines.push(line);
  return lines;
}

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

function drawCover(ctx, img, x, y, w, h) {
  const scale = Math.max(w / img.width, h / img.height);
  const dw = img.width * scale;
  const dh = img.height * scale;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  ctx.restore();
}

export async function buildStoneymollanCard(options = {}) {
  const link = options.link || 'https://uf51.love/Stoneymollan';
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

  const [img, mark, words] = await Promise.all([
    loadImage(options.image_url),
    loadImage(STONEYMOLLAN_MARK),
    cardWords(Object.values(WORDS)),
  ]);
  const t = (line) => words[line] || line;

  // Paper, cold scanline grain.
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(20,18,16,0.035)';
  for (let y = 0; y < H; y += 3) ctx.fillRect(0, y, W, 1);

  // The record's red bar across the top, and a hairline of it down the left edge —
  // the same two marks the page wears.
  ctx.fillStyle = SIGNAL;
  ctx.fillRect(0, 0, W, 10);
  ctx.fillRect(0, 10, 8, H - 10);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  // Andrew Shandy's mark at the head of the card, printed into the paper rather than
  // sitting on it: multiply drops the white of his file away, so what travels is his
  // drawing and nothing else. If his picture cannot be reached the card still draws.
  if (mark) {
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    const size = 104;
    ctx.drawImage(mark, (W - size) / 2, 44, size, size);
    ctx.restore();
  }

  ctx.fillStyle = MUTED;
  ctx.font = `700 20px ${MONO}`;
  ctx.fillText(t(WORDS.over), W / 2, 200);

  ctx.fillStyle = INK;
  ctx.font = `400 86px ${SERIF}`;
  ctx.fillText('Stoneymollan', W / 2, 288);

  ctx.strokeStyle = 'rgba(20,18,16,0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(PAD, 322);
  ctx.lineTo(W - PAD, 322);
  ctx.stroke();

  ctx.fillStyle = MUTED;
  ctx.font = `700 19px ${MONO}`;
  ctx.fillText(t(WORDS.route), W / 2, 358);
  ctx.fillStyle = SIGNAL;
  ctx.font = `700 18px ${MONO}`;
  ctx.fillText(t(WORDS.ways), W / 2, 392);

  // The picture, with the hand that made it kept inside the frame.
  if (img) {
    drawCover(ctx, img, PAD, 422, MAXW, 436);
    ctx.strokeStyle = 'rgba(20,18,16,0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(PAD, 422, MAXW, 436);
    if (options.image_credit) {
      ctx.fillStyle = 'rgba(20,18,16,0.8)';
      ctx.fillRect(PAD, 858, MAXW, 38);
      ctx.fillStyle = PAPER;
      ctx.font = `700 17px ${MONO}`;
      ctx.fillText(options.image_credit.toUpperCase(), W / 2, 883);
    }
  }

  // The lead, in the page's own words rather than a paraphrase of them.
  ctx.fillStyle = INK;
  ctx.font = `400 52px ${SERIF}`;
  const lead = wrapLines(ctx, t(WORDS.lead), MAXW - 60, 2);
  lead.forEach((line, i) => ctx.fillText(line, W / 2, 966 + i * 60));

  // What is on it, in as much detail as the card has room for — and said in their own
  // words, so the card cannot be forwarded to somebody expecting a hotel.
  ctx.fillStyle = 'rgba(20,18,16,0.82)';
  ctx.font = `500 24px ${MONO}`;
  const body = wrapLines(
    ctx,
    t(WORDS.body),
    MAXW - 90,
    3,
  );
  body.forEach((line, i) => ctx.fillText(line, W / 2, 1064 + i * 38));

  // Footer — the address a reader can check, and the covenant.
  ctx.fillStyle = INK;
  ctx.fillRect(0, FOOTER_TOP, W, H - FOOTER_TOP);
  ctx.fillStyle = PAPER;
  ctx.font = `700 22px ${MONO}`;
  ctx.fillText(link.replace(/^https?:\/\//, ''), W / 2, FOOTER_TOP + 66);
  ctx.fillStyle = MARK;
  ctx.font = `700 26px ${MONO}`;
  ctx.fillText('x  =  x', W / 2, FOOTER_TOP + 118);

  // The hand that drew the mark is named on the card, as it is on the page.
  ctx.fillStyle = 'rgba(244,239,228,0.5)';
  ctx.font = `700 15px ${MONO}`;
  ctx.fillText(MARK_CREDIT.toUpperCase(), W / 2, FOOTER_TOP + 152);

  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), 'image/png'));
}