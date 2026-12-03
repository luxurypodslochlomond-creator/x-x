import { describe, it, expect } from 'vitest';
import subjectMarkPaths from '@/components/climate/subjectMarkPaths';

// ── A MARK IS ITS ARRANGEMENT, NOT ITS BAR LENGTHS ─────────────────────────────
// Brian, 3 December: "how come the marks/symbols are mostly the same in places bro is that
// on purpose?" The honest answer was half yes, half fault. Drawn to one rule, the marks had
// drifted into one gesture, and three of them — all, other and air quality — were the same
// three bars at slightly different lengths. Two blocks with a red column between them was
// drought, and it was also sanitation.
//
// These are the five that were redrawn, held apart from here on. The silhouette is read from
// the mark's own path data: every plain rectangle as x/y/width/height. Curves are left out,
// because a curved mark has never been mistakable for another at nineteen pixels.
const bars = (mark) =>
  [...mark.join(' ').matchAll(/M(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)h(-?\d+(?:\.\d+)?)v(-?\d+(?:\.\d+)?)/g)]
    .map((m) => [Number(m[1]), Number(m[2]), Math.abs(Number(m[3])), Math.abs(Number(m[4]))]);

const REDRAWN = ['all', 'other', 'air_quality', 'drought', 'sanitation_hygiene'];

describe('the subject marks', () => {
  it('gives each of the five that collided a silhouette of its own', () => {
    const seen = new Map();
    for (const key of REDRAWN) {
      const shape = JSON.stringify(bars(subjectMarkPaths[key]));
      expect(seen.has(shape), `${key} is drawn the same as ${seen.get(shape)}`).toBe(false);
      seen.set(shape, key);
    }
    expect(seen.size).toBe(REDRAWN.length);
  });

  it('keeps every drawn mass inside the forty-unit square', () => {
    for (const [key, [ink, red]] of Object.entries(subjectMarkPaths)) {
      for (const [x, y, w, h] of [...bars([ink]), ...bars([red])]) {
        expect(x, key).toBeGreaterThanOrEqual(0);
        expect(y, key).toBeGreaterThanOrEqual(0);
        expect(x + w, key).toBeLessThanOrEqual(40);
        expect(y + h, key).toBeLessThanOrEqual(40);
      }
    }
  });
});