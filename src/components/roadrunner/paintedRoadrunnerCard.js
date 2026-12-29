import { ROADRUNNER_PAINTING } from '@/components/roadrunner/roadrunnerPainting';

const loadPainting = () => new Promise((resolve, reject) => {
  const image = new Image();
  image.crossOrigin = 'anonymous';
  image.onload = () => resolve(image);
  image.onerror = () => reject(new Error('The painting could not load.'));
  image.src = ROADRUNNER_PAINTING;
});

export default async function drawPaintedRoadrunnerCard(t) {
  const [painting] = await Promise.all([loadPainting(), document.fonts.load('700 104px "Barlow Condensed"')]);
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1600;
  const ctx = canvas.getContext('2d');
  const tokens = window.getComputedStyle(document.documentElement);
  const paper = `rgb(${tokens.getPropertyValue('--record-paper').trim()})`;
  const ink = `rgb(${tokens.getPropertyValue('--record-ink').trim()})`;
  const red = `rgb(${tokens.getPropertyValue('--record-red').trim()})`;
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, 1080, 1600);
  ctx.drawImage(painting, 0, 0, 1080, 1440);
  ctx.fillStyle = red;
  ctx.textAlign = 'center';
  // The card carries the same stamped plate the sign over the doors does, so a picture
  // sent into a chat and the page it opens are visibly the same company.
  ctx.font = '700 168px "Barlow Condensed", "Arial Narrow", sans-serif';
  ctx.fillText('ROAD', 540, 192, 930);
  ctx.fillText('RUNNER', 540, 352, 930);
  ctx.fillStyle = ink;
  ctx.font = '30px "Record UI", sans-serif';
  ctx.fillText(t('every load priced · out as a pdf'), 540, 428, 940);
  const fade = ctx.createLinearGradient(0, 1320, 0, 1440);
  fade.addColorStop(0, 'transparent');
  fade.addColorStop(1, paper);
  ctx.fillStyle = fade;
  ctx.fillRect(0, 1320, 1080, 120);
  ctx.fillStyle = ink;
  ctx.font = '30px "Record UI", sans-serif';
  ctx.fillText(t('the book, the papers and the money'), 540, 1475, 930);
  ctx.fillStyle = red;
  ctx.font = '700 35px "Record UI", sans-serif';
  ctx.fillText('cb51.io/roadrunner', 540, 1540);
  return canvas;
}