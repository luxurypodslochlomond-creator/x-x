import { loadRecordCardFonts } from '@/components/climate/recordTypography';
import { recordOrigin } from '@/components/climate/recordAddress';
import { cardWords, cardTongueIsRightToLeft } from '@/components/climate/cardTongue';

// ── ONE HAND, AS A CARD ────────────────────────────────────────────────────────
// The same card Francis has, for every other hand in the room: their name at the size a name
// belongs at, their country, their own sentence in quotation marks because it is theirs and
// not ours, and — where the wall already holds a drawing of theirs — that drawing, printed
// whole and never cropped.
//
// The picture is always the hand's own. A card carrying somebody else's drawing under
// somebody else's name is the one lie this room cannot tell, so a hand with nothing on the
// wall yet gets a card of their words alone, and nothing is borrowed to fill the space.
//
// Only the record's own labels are translated. A person's own words never are.
//
// Drawn in the browser, on the device of whoever shares it. Making the card sends nothing.
const W = 1080;
const H = 1350;
const PAD = 60;
const MAXW = W - PAD * 2;
const FOOTER_TOP = 1200;

// The words the record says on the hand's behalf — the only lines on this card that are ours.
const CARD_LINES = [
  '8TH CARTOONAFRICA BIENNIAL · ONLINE · 29 NOVEMBER 2026',
  'ONE HAND · ON THE RECORD',
  'ONE THEME · ONE VOICE · EVERY CARTOONIST FROM THEIR OWN COUNTRY',
];

function wrap(ctx, text, maxWidth, maxLines) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  words.forEach((word) => {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth || !line) { line = test; return; }
    lines.push(line);
    line = word;
  });
  if (line) lines.push(line);
  return lines.slice(0, maxLines);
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

export async function buildHandShareCard(hand = {}, options = {}) {
  const origin = String(options.origin || recordOrigin()).replace(/^https?:\/\//, '').replace(/\/$/, '');
  const [image, fonts, words] = await Promise.all([
    loadImage(hand.image),
    loadRecordCardFonts(),
    cardWords(CARD_LINES),
  ]);
  const { DISPLAY, MONO, colors: { PAPER, SUN, INK, RED, MARK, MUTED } } = fonts;
  const t = (line) => words[line] || line;

  // A tongue that reads right to left is laid out from the other edge.
  const rtl = cardTongueIsRightToLeft();
  const near = rtl ? W - PAD : PAD;
  const far = rtl ? PAD : W - PAD;
  const align = rtl ? 'right' : 'left';

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);

  // Whose book this is, said before anything of ours.
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, W, 78);
  ctx.fillStyle = SUN;
  ctx.font = `700 17px ${MONO}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(t(CARD_LINES[0]), W / 2, 40);
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = RED;
  ctx.font = `700 19px ${MONO}`;
  ctx.fillText(t(CARD_LINES[1]), near, 138);

  // Their name, at the size a name belongs at — and never translated.
  ctx.fillStyle = INK;
  ctx.font = `700 84px ${DISPLAY}`;
  const nameLines = wrap(ctx, hand.name, MAXW, 3);
  nameLines.forEach((line, i) => ctx.fillText(line, near, 240 + i * 92));
  let y = 240 + (nameLines.length - 1) * 92;

  // Where they are from, and what they do there — both only where they said so.
  y += 58;
  const country = String(hand.country || '').toUpperCase();
  if (country) {
    ctx.fillStyle = RED;
    ctx.font = `700 24px ${MONO}`;
    ctx.fillText(country, near, y);
    y += 42;
  }

  const roleLines = hand.role ? wrap(ctx, hand.role, MAXW, 2) : [];
  if (roleLines.length) {
    ctx.fillStyle = INK;
    ctx.font = `700 20px ${MONO}`;
    roleLines.forEach((line, i) => ctx.fillText(line, near, y + i * 30));
    y += (roleLines.length - 1) * 30 + 46;
  }

  ctx.fillStyle = INK;
  ctx.fillRect(PAD, y, MAXW, 3);
  y += 66;

  // Their own sentence, in quotation marks because it is theirs, not ours. Set smaller where
  // a drawing has to share the card with it, and never cut down to a slogan.
  ctx.fillStyle = INK;
  ctx.font = `400 ${image ? 34 : 40}px ${DISPLAY}`;
  const qStep = image ? 48 : 58;
  const quoteLines = wrap(ctx, `\u201C${hand.words || ''}\u201D`, MAXW, image ? 4 : 7);
  quoteLines.forEach((line, i) => ctx.fillText(line, near, y + i * qStep));
  y += (quoteLines.length - 1) * qStep + (image ? 34 : 58);

  ctx.fillStyle = MUTED;
  ctx.font = `400 18px ${MONO}`;
  ctx.fillText(hand.credit || "THEIR OWN WORDS, FROM THE BIENNIAL'S ONLINE SESSION", near, y);

  // Their drawing, printed whole and never cropped: the picture is the reason to open this.
  if (image) {
    const artTop = y + 34;
    const artRoom = FOOTER_TOP - 44 - artTop;
    const scale = Math.min(MAXW / image.width, artRoom / image.height);
    const width = image.width * scale;
    const height = image.height * scale;
    const x = PAD + (MAXW - width) / 2;
    ctx.fillStyle = '#fffdf7';
    ctx.fillRect(x - 8, artTop - 8, width + 16, height + 16);
    ctx.drawImage(image, x, artTop, width, height);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.strokeRect(x - 8, artTop - 8, width + 16, height + 16);
  }

  // The foot: what the room is for, and the address this hand answers at.
  ctx.fillStyle = INK;
  ctx.fillRect(0, FOOTER_TOP, W, H - FOOTER_TOP);
  ctx.fillStyle = SUN;
  ctx.font = `700 18px ${MONO}`;
  wrap(ctx, t(CARD_LINES[2]), MAXW - 200, 2).forEach((line, i) => ctx.fillText(line, near, FOOTER_TOP + 48 + i * 26));
  ctx.fillStyle = PAPER;
  ctx.font = `700 21px ${MONO}`;
  ctx.fillText(`${origin}/hand/${hand.slug}`, near, FOOTER_TOP + 122);
  ctx.textAlign = rtl ? 'left' : 'right';
  ctx.fillStyle = MARK;
  ctx.font = `700 24px ${MONO}`;
  ctx.fillText('x = x', far, FOOTER_TOP + 122);
  ctx.textAlign = 'left';

  // The room's own edge, in the room's own yellow.
  ctx.fillStyle = SUN;
  ctx.fillRect(rtl ? W - 10 : 0, 0, 10, H);

  return new Promise((resolve, reject) => canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('The card could not be saved. Please try again.'))), 'image/png'));
}

// What the share button reads out: the hand's own name and country, and their own sentence.
export function handCardEntry(hand) {
  return {
    id: hand.slug,
    title: hand.name,
    headline: [hand.name, hand.country].filter(Boolean).join(' \u00B7 '),
    description: hand.words,
  };
}