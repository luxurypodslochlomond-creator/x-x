import { loadRecordCardFonts } from '@/components/climate/recordTypography';
import { recordOrigin } from '@/components/climate/recordAddress';
import { cardWords, cardTongueIsRightToLeft } from '@/components/climate/cardTongue';

// ── ONE HAND, AS A CARD ────────────────────────────────────────────────────────
// The same card Francis has, for a hand who has not sent a drawing yet: their name at the
// size a name belongs at, their country, and their own sentence in quotation marks because
// it is theirs and not ours.
//
// There is no picture on it, and that is deliberate. A card carrying somebody else's drawing
// under somebody else's name is the one lie this room cannot tell — so on a hand's first
// card the words are the picture. The moment they send a drawing, it goes up on the wall
// under their name and their card can carry it.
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

export async function buildHandShareCard(hand = {}, options = {}) {
  const origin = String(options.origin || recordOrigin()).replace(/^https?:\/\//, '').replace(/\/$/, '');
  const [fonts, words] = await Promise.all([loadRecordCardFonts(), cardWords(CARD_LINES)]);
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
  y += 74;

  // Their own sentence, in quotation marks because it is theirs, not ours.
  ctx.fillStyle = INK;
  ctx.font = `400 40px ${DISPLAY}`;
  const quoteLines = wrap(ctx, `\u201C${hand.words || ''}\u201D`, MAXW, 7);
  quoteLines.forEach((line, i) => ctx.fillText(line, near, y + i * 58));
  y += (quoteLines.length - 1) * 58 + 58;

  ctx.fillStyle = MUTED;
  ctx.font = `400 19px ${MONO}`;
  ctx.fillText("THEIR OWN WORDS, FROM THE BIENNIAL'S ONLINE SESSION", near, y);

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
    headline: `${hand.name} \u00B7 ${hand.country}`,
    description: hand.words,
  };
}