/**
 * ROADRUNNER'S MARK, AS A REAL PICTURE.
 *
 * A phone will not put anything on its home screen unless the manifest hands it a true
 * raster image at the size it claims. An SVG called a 192 PNG is exactly the fault that
 * leaves an Android user with a grey square, so this draws the mark once, as bytes, at
 * whatever size is asked for: no storage, no dependency, nothing to go stale.
 *
 * What is drawn is the road the money is earned on — night going to tarmac, one amber
 * line running away from the cab, and the light at the end of it. It reads at 192px on
 * a home screen and at 512 on a splash, which a wordmark never does.
 *
 *   /api/functions/serveRoadrunnerIcon?size=192              the manifest
 *   /api/functions/serveRoadrunnerIcon?size=512              the splash
 *   /api/functions/serveRoadrunnerIcon?size=512&maskable=1   Android, which crops to a circle
 */

import { encodePng } from '../../shared/pngEncode.ts';

type RGB = [number, number, number];

const CAB: RGB = [11, 12, 14]; // the deepest band
const SLATE: RGB = [23, 26, 32]; // the page, lifted off black
const TARMAC: RGB = [46, 52, 60];
const AMBER: RGB = [255, 176, 32];
const NEON: RGB = [255, 194, 74];

const mix = (a: RGB, b: RGB, t: number): RGB => [
  Math.round(a[0] + (b[0] - a[0]) * t),
  Math.round(a[1] + (b[1] - a[1]) * t),
  Math.round(a[2] + (b[2] - a[2]) * t),
];

// inset shrinks the scene toward the middle without touching the background, so Android's
// circular mask can crop the corners away and still leave a whole road behind the icon.
function draw(w: number, h: number, inset: number): Uint8Array {
  const px = new Uint8Array(w * h * 3);
  const cx = w / 2;
  const padY = (h * (1 - inset)) / 2;
  const yTop = padY;
  const yBot = h - padY;
  const span = yBot - yTop;
  const horizon = yTop + span * 0.46;
  const maxHalf = w * 0.46 * inset;
  const unit = Math.min(w, h);
  const glowBand = span * 0.34;

  const put = (x: number, y: number, c: RGB) => {
    const i = (y * w + x) * 3;
    px[i] = c[0];
    px[i + 1] = c[1];
    px[i + 2] = c[2];
  };

  for (let y = 0; y < h; y++) {
    // night going down into the surface the book sits on
    const bg = mix(CAB, SLATE, 0.14 + 0.55 * (y / h));

    // the light of the truck stop, washing up off the horizon
    let sky = bg;
    if (y < horizon) {
      const g = 1 - (horizon - y) / glowBand;
      if (g > 0) sky = mix(bg, AMBER, g * g * 0.3);
    }

    for (let x = 0; x < w; x++) put(x, y, sky);
    if (y < horizon) continue;

    const t = (y - horizon) / (yBot - horizon);
    const half = maxHalf * Math.pow(t, 1.35);
    const tarmac = mix(TARMAC, [64, 72, 82], Math.min(1, t * 0.7));

    const from = Math.max(0, Math.round(cx - half));
    const to = Math.min(w - 1, Math.round(cx + half));
    for (let x = from; x <= to; x++) put(x, y, tarmac);

    // the centre line, in perspective — four dashes, each wider than the last
    const inDash =
      (t >= 0.09 && t <= 0.17) ||
      (t >= 0.3 && t <= 0.42) ||
      (t >= 0.58 && t <= 0.74) ||
      t >= 0.9;
    if (inDash) {
      const lineHalf = Math.max(w * 0.004, w * (0.002 + t * 0.011));
      const lf = Math.max(from, Math.round(cx - lineHalf));
      const lt = Math.min(to, Math.round(cx + lineHalf));
      for (let x = lf; x <= lt; x++) put(x, y, NEON);
    }
  }

  // the light at the end of the road — the one mark that survives being shrunk
  const dotR = Math.max(1.2, unit * 0.017);
  for (let y = Math.floor(horizon - dotR); y <= Math.ceil(horizon + dotR); y++) {
    for (let x = Math.floor(cx - dotR); x <= Math.ceil(cx + dotR); x++) {
      if (x < 0 || x >= w || y < 0 || y >= h) continue;
      const dx = x + 0.5 - cx;
      const dy = y + 0.5 - horizon;
      if (dx * dx + dy * dy <= dotR * dotR) put(x, y, NEON);
    }
  }

  return px;
}

export default async function (req: Request): Promise<Response> {
  try {
    const url = new URL(req.url);
    // Never let a query string ask for a picture the server cannot afford to draw.
    const asked = Number(url.searchParams.get('size') || 0) || 512;
    const size = Math.max(16, Math.min(1024, Math.round(asked)));
    const inset = url.searchParams.get('maskable') === '1' ? 0.78 : 1;

    const png = await encodePng(draw(size, size, inset), size, size);

    return new Response(png, {
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'public, max-age=3600',
        'Content-Length': String(png.length),
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (error) {
    console.error('serveRoadrunnerIcon failed:', error);
    return Response.json({ error: 'Could not draw the mark' }, { status: 500 });
  }
}