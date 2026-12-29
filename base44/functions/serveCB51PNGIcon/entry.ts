/**
 * CB51'S MARK, AS A REAL PICTURE.
 *
 * A phone will not put anything on a home screen unless the manifest hands it a true raster
 * image at the size it claims, and a push notification wants the same. This function used to
 * paste two base64 pictures into itself by hand, and both were damaged: 653 and 441 characters,
 * neither a multiple of four, so decoding them threw, every single call, and the function
 * answered with an error instead of an icon. The bytes, once forced open, were not even a
 * picture — one claimed to be 192 x 0, the other 2048 x 32.
 *
 * So nothing is pasted in any more. The mark is drawn in code at whatever size is asked for,
 * with the same PNG writer the climate record and Roadrunner use (base44/shared/pngEncode.ts):
 * the radio signal the brand was built on — three rings and a centre dot in cyan on near-black.
 * No letters, because a Worker has no font to set them with, and a mark that reads at 192px on
 * a home screen does not need them.
 *
 *   /api/functions/serveCB51PNGIcon?size=192    the manifest's app icon
 *   /api/functions/serveCB51PNGIcon?size=512    the splash
 */

import { encodePng } from '../../shared/pngEncode.ts';

const CYAN: [number, number, number] = [6, 182, 212];
const NIGHT_TOP: [number, number, number] = [0, 0, 0];
const NIGHT_BOTTOM: [number, number, number] = [10, 15, 26];

const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

function drawMark(size: number): Uint8Array {
  const pixels = new Uint8Array(size * size * 3);
  const c = size / 2;

  // The signal, outside in: a soft outer wave, then two rings, then the dot at the centre.
  const rings = [
    { r: size * 0.35, w: size * 0.03, a: 0.45 },
    { r: size * 0.25, w: size * 0.035, a: 1 },
    { r: size * 0.15, w: size * 0.03, a: 1 },
  ];
  const dotR = size * 0.08;
  const glowR = size * 0.44;

  for (let y = 0; y < size; y++) {
    const t = size > 1 ? y / (size - 1) : 0;
    const ground: [number, number, number] = [
      Math.round(NIGHT_TOP[0] + (NIGHT_BOTTOM[0] - NIGHT_TOP[0]) * t),
      Math.round(NIGHT_TOP[1] + (NIGHT_BOTTOM[1] - NIGHT_TOP[1]) * t),
      Math.round(NIGHT_TOP[2] + (NIGHT_BOTTOM[2] - NIGHT_TOP[2]) * t),
    ];

    for (let x = 0; x < size; x++) {
      const dx = x + 0.5 - c;
      const dy = y + 0.5 - c;
      const d = Math.sqrt(dx * dx + dy * dy);

      // A faint halo so the mark sits in the dark rather than on it.
      const glow = d < glowR ? 0.16 * Math.pow(1 - d / glowR, 2) : 0;

      let ink = glow;
      for (const ring of rings) {
        const edge = clamp01(ring.w / 2 + 0.5 - Math.abs(d - ring.r));
        if (edge > 0) ink = Math.max(ink, edge * ring.a);
      }
      const dot = clamp01(dotR + 0.5 - d);
      if (dot > 0) ink = Math.max(ink, dot);

      const i = (y * size + x) * 3;
      pixels[i] = Math.round(ground[0] + (CYAN[0] - ground[0]) * ink);
      pixels[i + 1] = Math.round(ground[1] + (CYAN[1] - ground[1]) * ink);
      pixels[i + 2] = Math.round(ground[2] + (CYAN[2] - ground[2]) * ink);
    }
  }

  return pixels;
}

export default async function (req: Request): Promise<Response> {
  try {
    const url = new URL(req.url);
    const asked = Number(url.searchParams.get('size') || 0);

    // Never let a query string ask for a picture the server cannot afford to draw.
    const size = Math.max(64, Math.min(1024, Math.round(asked) || 192));

    const png = await encodePng(drawMark(size), size, size);

    return new Response(png, {
      headers: {
        'Content-Type': 'image/png',
        'Content-Length': String(png.length),
        'Cache-Control': 'public, max-age=86400',
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (error) {
    console.error('serveCB51PNGIcon failed:', error);
    return Response.json({ error: 'Could not draw the icon' }, { status: 500 });
  }
}