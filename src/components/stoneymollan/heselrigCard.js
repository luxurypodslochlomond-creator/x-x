import { cardWords, cardTongueIsRightToLeft } from '@/components/climate/cardTongue';
import { HESELRIG } from '@/components/stoneymollan/heselrig';

// ── HESELRIG, AS A CARD ───────────────────────────────────────────────────────
// The same card the hill gets, for the festival up the road: the name, the day, the place,
// and their own line in their own words. No picture, because the only pictures of Heselrig
// are theirs and a card is not the place to borrow one — the type does the work, which is
// what the hill's own sheet does too.
//
// What is translated is the record's furniture: the day, and the small label that says the
// sentence underneath is theirs rather than ours. Their sentence is not translated, because
// a festival's own description of itself is a quotation, and a quotation in another hand is
// no longer the thing that was said.

const W = 1080;
const H = 1350;
const FOOTER_TOP = H - 170;

const PAPER = '#f4efe4';
const INK = '#141210';
const SIGNAL = '#b3261e';
const MARK = '#cc2d2a';
const MUTED = '#6b6258';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
const SERIF = '"Source Serif 4", Georgia, "Times New Roman", serif';

const WORDS = {
  when: 'SATURDAY 10 JULY 2027',
  where: 'LANARK · SCOTLAND',
  inTheirWords: 'IN THEIR OWN WORDS',
  foot: 'THE FESTIVAL’S OWN WORDS · THE FESTIVAL’S OWN ADDRESS',
};

function wrapLines(ctx, text, maxWidth, maxLines) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth || !line) { line = test; continue; }
    lines.push(line);
    if (lines.length === maxLines) return lines;
    line = word;
  }
  if (line && lines.length < maxLines) lines.push(line);
  return lines;
}

export async function buildHeselrigCard() {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (cardTongueIsRightToLeft()) ctx.direction = 'rtl';

  try {
    await Promise.all([
      document.fonts.load(`400 100px ${SERIF}`),
      document.fonts.load(`700 20px ${MONO}`),
    ]);
  } catch { /* the system faces still read fine */ }

  const words = await cardWords(Object.values(WORDS));
  const t = (line) => words[line] || line;

  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(20,18,16,0.035)';
  for (let y = 0; y < H; y += 3) ctx.fillRect(0, y, W, 1);

  ctx.fillStyle = SIGNAL;
  ctx.fillRect(0, 0, W, 10);
  ctx.fillRect(0, 10, 8, H - 10);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = MUTED;
  ctx.font = `700 19px ${MONO}`;
  ctx.fillText(t(WORDS.when), W / 2, 96);

  ctx.fillStyle = INK;
  ctx.font = `400 108px ${SERIF}`;
  ctx.fillText(HESELRIG.name, W / 2, 216);

  ctx.strokeStyle = 'rgba(20,18,16,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(120, 258);
  ctx.lineTo(W - 120, 258);
  ctx.stroke();

  ctx.fillStyle = SIGNAL;
  ctx.font = `700 22px ${MONO}`;
  ctx.fillText(t(WORDS.where), W / 2, 306);

  // Their sentence, in their words, given the middle of the card and nothing else beside it.
  ctx.fillStyle = MUTED;
  ctx.font = `700 16px ${MONO}`;
  ctx.fillText(t(WORDS.inTheirWords), W / 2, 470);

  ctx.fillStyle = INK;
  ctx.font = `400 58px ${SERIF}`;
  const quote = wrapLines(ctx, `“${HESELRIG.line}”`, W - 200, 3);
  quote.forEach((line, i) => ctx.fillText(line, W / 2, 550 + i * 70));

  ctx.fillStyle = MUTED;
  ctx.font = `700 17px ${MONO}`;
  ctx.fillText(t(WORDS.foot), W / 2, FOOTER_TOP - 40);

  ctx.fillStyle = INK;
  ctx.fillRect(0, FOOTER_TOP, W, H - FOOTER_TOP);
  ctx.fillStyle = PAPER;
  ctx.font = `700 22px ${MONO}`;
  ctx.fillText(HESELRIG.site.replace(/^https?:\/\//, ''), W / 2, FOOTER_TOP + 66);
  ctx.fillStyle = MARK;
  ctx.font = `700 26px ${MONO}`;
  ctx.fillText('x  =  x', W / 2, FOOTER_TOP + 118);
  ctx.fillStyle = 'rgba(244,239,228,0.5)';
  ctx.font = `700 15px ${MONO}`;
  ctx.fillText(HESELRIG.venue.toUpperCase(), W / 2, FOOTER_TOP + 152);

  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), 'image/png'));
}