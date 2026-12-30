// ── MEASURED, NOT GUESSED ───────────────────────────────────────────────────
// The cowboy's drivers take the picture at the gate, and some of them take a bad one: a
// dark rectangle, a thumb over the signature, a sheet photographed from so far off that the
// writing is four pixels high. Nothing here decides whether a paper is legally good — that
// is not knowable by arithmetic and pretending otherwise would be the one lie this book
// cannot tell. What it does decide is whether the picture is *legible*, which is measurable
// on the phone in about ten milliseconds, with no model, no upload and no signal.
//
// Kelvin: measure the thing itself. Shannon: a photograph nobody can read carries nothing.
//
// The thresholds are deliberately loose. A check that cries wolf on a good photograph trains
// a man to ignore it, and an ignored warning is worse than none. So it only speaks when the
// picture is genuinely unusable: too small to print, too dark to read, all one tone, or flat
// as a lens cap.
const SAMPLE = 260;

const loadImage = (file) => new Promise((resolve, reject) => {
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
  img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('That picture could not be read.')); };
  img.src = url;
});

export async function measurePicture(file) {
  const img = await loadImage(file);
  const width = img.naturalWidth || img.width || 0;
  const height = img.naturalHeight || img.height || 0;
  const scale = Math.min(1, SAMPLE / Math.max(width, height, 1));
  const w = Math.max(1, Math.round(width * scale));
  const h = Math.max(1, Math.round(height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return { width, height, mean: null, spread: null, detail: null };
  ctx.drawImage(img, 0, 0, w, h);
  const { data } = ctx.getImageData(0, 0, w, h);

  const luma = new Float32Array(w * h);
  let sum = 0;
  for (let i = 0, p = 0; i < data.length; i += 4, p += 1) {
    const value = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
    luma[p] = value;
    sum += value;
  }
  const mean = sum / luma.length;
  let variance = 0;
  for (let p = 0; p < luma.length; p += 1) {
    const d = luma[p] - mean;
    variance += d * d;
  }
  // How much light there is, and how much the tones differ — the two numbers that tell a
  // signed sheet from a black rectangle.
  const spread = Math.sqrt(variance / luma.length);

  // Detail: the average step between neighbouring pixels. A sharp photograph of writing
  // steps hard at every letter; a blurred one, or a lens cap, barely moves.
  let step = 0;
  let count = 0;
  for (let y = 0; y < h; y += 1) {
    for (let x = 1; x < w; x += 1) {
      step += Math.abs(luma[y * w + x] - luma[y * w + x - 1]);
      count += 1;
    }
  }
  return { width, height, mean, spread, detail: count ? step / count : null };
}

// The faults, as short lines a driver reads standing up. Keys, so they translate.
export async function pictureFaults(file) {
  const m = await measurePicture(file);
  const faults = [];
  if (!m.width || !m.height) return ['that file is not a picture'];
  if (Math.max(m.width, m.height) < 900) faults.push('too small to read when it is printed');
  if (m.mean !== null) {
    if (m.mean < 32) faults.push('too dark to read — take it again in the light');
    else if (m.mean > 236 && m.spread < 12) faults.push('washed out — the writing may not show');
    else if (m.detail !== null && m.detail < 1 && m.spread < 20) faults.push('no detail in it — it looks blurred or covered');
  }
  return faults;
}

// ── AND THE FIELDS THAT MAKE A PAPER EVIDENCE ───────────────────────────────
// A signature with no load number on it is a photograph of a signature: the office cannot
// match it to a ticket, and the customer cannot match it to a job. These are the things on
// the job itself that the paper has to name, and the driver is told before he leaves the
// gate rather than after the invoice comes back.
//
// ── AND THE TWO THAT WERE QUIETLY MISSING ───────────────────────────────────
// Brian, 29 December: "some info on POD etc sometimes missing so need to make sure it's all
// there". He was right, and the two that went missing were the two that get argued about:
// where the load actually went, and the name of the man who signed for it. A signature with
// no name beside it is a scrawl, and a paper with no place on it cannot be shown to be for
// that drop — so both are named here, at the gate, while the man who took it is still there.
// Nothing is blocked: a fault is a sentence he can read, not a door that shuts.
export const jobPaperFaults = (job) => {
  const faults = [];
  if (!String(job?.job_no || '').trim()) faults.push('no job number on this load — the paper cannot be matched to it');
  if (!String(job?.customer || '').trim()) faults.push('no customer named on this load — nobody to bill the paper to');
  if (!String(job?.to || '').trim()) faults.push('no place on this load — the paper does not say where it went');
  if (!String(job?.pod_signed_by || '').trim()) faults.push('no name of who signed for it — write the name that is on the paper');
  // ── A CLAUSE IS ONLY WORTH WHAT IS BEHIND IT ──
  // "Damaged" with no sentence beside it is a word a customer can argue with, and "damaged" with
  // no photograph is a word with nothing behind it at all. Both are said here, on the phone, while
  // the man is still standing at the back of the trailer — which is the only moment either can be
  // put right.
  if (job?.pod_condition === 'claused') {
    if (!String(job?.pod_clause_note || '').trim()) {
      faults.push('marked damaged or short with nothing written beside it — say what was wrong');
    }
    if (!job?.pod) {
      faults.push('damaged or short, and no picture of it — photograph the sheet before you leave');
    }
  }
  return faults;
};