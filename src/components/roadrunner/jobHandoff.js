import { getPod, savePod } from '@/components/roadrunner/podStore';
import { book } from '@/components/roadrunner/bookStore';
import { nextJobNumber } from '@/components/roadrunner/jobs/jobTraffic';

// ── THE ONE PLACE THE WORK CROSSES FROM ONE PHONE TO ANOTHER ──────────────────
// The book is one device's book, and the POD is one device's picture. That is the right way
// round for a man's own paperwork — nothing sits on a server, nothing can be watched, and it
// opens in a yard with no signal because there is nothing to fetch.
//
// But a driver's phone is not the office's phone, and until now a finished job died where it
// was finished: the picture at the back of a trailer never reached the person who sends the
// invoice, so the office retyped the week from memory at nine at night. That is the join this
// file is, and it is deliberately the smallest one that works.
//
// A hand-off is one file: the job, and the photograph of its signature, together. It leaves by
// the phone's own share sheet — WhatsApp, mail, whatever the man already uses — and it is taken
// into the office book with one tap on the other end. No account, no sign-in, no bucket, no
// link that keeps working after it is sent. The picture travels because somebody pressed send,
// which is the only consent worth having over another person's signature.
//
// What this is not: a live shared book. Two phones with this file are still two books, and if
// the day comes that three trucks need one book updating at once, that is a real sync and a
// real decision — not something to smuggle in behind a share button.
export const HANDOFF_KIND = 'roadrunner.job';
export const HANDOFF_VERSION = 1;

// A picture kept on the device is a Blob; a picture that travels is text. One conversion, in
// one place, so nothing else in the book has to know how a photograph is written down.
const asText = (blob) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });

const asBlob = async (text) => (await fetch(text)).blob();

const FILE_END = '.rrjob.json';
const fileNameOf = (job) => `RR19-${String(job?.job_no || 'job').replace(/[^\w-]/g, '')}${FILE_END}`;

// The job as it is written down, without the id this phone gave it: the office gives it its
// own, because two phones naming the same record the same thing is how a book gets two rows
// that look like one.
export async function buildHandoff(job = {}) {
  let picture = '';
  if (job.id && job.pod?.saved_at) {
    const held = await getPod(job.id).catch(() => null);
    if (held?.blob) picture = await asText(held.blob);
  }
  return {
    kind: HANDOFF_KIND,
    version: HANDOFF_VERSION,
    made_on: new Date().toISOString(),
    from: String(job.driver || '').trim(),
    job: {
      job_no: job.job_no || '',
      date_accepted: job.date_accepted || '',
      driver: job.driver || '',
      // The registration travels, not the id: a wagon's id belongs to the phone it was written on,
      // and the office's book gives a wagon its own. The reg is the word both books can agree on.
      vehicle_reg: job.vehicle_reg || '',
      // The trailer travels for the same reason the unit does: the office has to be able
      // to say which piece of equipment is on the load when a test date comes up.
      trailer_reg: job.trailer_reg || '',
      customer: job.customer || '',
      from: job.from || '',
      to: job.to || '',
      via: job.via || '',
      special_instructions: job.special_instructions || '',
      custom_requirements: job.custom_requirements || '',
      pod_returned: Boolean(job.pod_returned),
      invoice_sent: Boolean(job.invoice_sent),
      invoice_paid: Boolean(job.invoice_paid),
      pod: job.pod || null,
    },
    picture,
  };
}

// Out through the phone's own share sheet where there is one, and out as a file where there is
// not. Both are the same hand-off; only the door differs, and the man is told which one he got.
export async function sendJobOn(job) {
  const handoff = await buildHandoff(job);
  const file = new File([JSON.stringify(handoff)], fileNameOf(job), { type: 'application/json' });

  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: `${job.job_no || 'Job'} — Roadrunner 19` });
      return 'shared';
    } catch (error) {
      // A man who changes his mind in the share sheet has not failed at anything.
      if (error?.name === 'AbortError') return 'cancelled';
    }
  }

  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileNameOf(job);
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  return 'saved';
}

export async function readHandoff(file) {
  let parsed = null;
  try {
    parsed = JSON.parse(await file.text());
  } catch {
    throw new Error('That file could not be read. Send the .rrjob.json exactly as it came.');
  }
  if (parsed?.kind !== HANDOFF_KIND || !parsed?.job?.from || !parsed?.job?.to) {
    throw new Error('That is not a job from Roadrunner 19 — it has no run on it.');
  }
  return parsed;
}

// ── INTO THE OFFICE'S BOOK ────────────────────────────────────────────────────
// Its own number, its own picture, and the day it arrived. The driver's own number is kept
// unless it would collide with one already on this sheet, in which case the sheet's next number
// is given and the driver's own is kept beside it — a number that means two jobs is worse than
// a job that has two numbers.
export async function takeInHandoff(handoff) {
  const job = handoff?.job || {};
  const sheet = book.RoadrunnerJob.list();
  const theirs = String(job.job_no || '').trim();
  const clash = Boolean(theirs) && sheet.some((row) => String(row.job_no || '') === theirs);
  const number = clash || !theirs ? nextJobNumber(sheet) : theirs;
  const arrived = new Date().toISOString();

  const record = book.RoadrunnerJob.create({
    job_no: number,
    their_job_no: clash ? theirs : '',
    date_accepted: job.date_accepted || arrived.slice(0, 10),
    driver: String(job.driver || handoff?.from || '').trim(),
    // The unit arrives as a registration and is kept as one. The office book's own wagon records
    // are its own; a job that names the reg is enough to read the money against a motor, and it
    // stays true even if the office calls that wagon something else.
    vehicle_id: '',
    vehicle_reg: String(job.vehicle_reg || '').trim(),
    trailer_id: '',
    trailer_reg: String(job.trailer_reg || '').trim(),
    customer: job.customer || '',
    from: job.from || '',
    to: job.to || '',
    via: job.via || '',
    special_instructions: job.special_instructions || '',
    custom_requirements: job.custom_requirements || '',
    pod_returned: Boolean(handoff?.picture || job.pod_returned),
    invoice_sent: false,
    invoice_paid: false,
    pod: handoff?.picture
      ? { ...(job.pod || {}), saved_at: job.pod?.saved_at || arrived, from_road: true }
      : job.pod || null,
    received_on: arrived,
  });

  if (handoff?.picture) {
    const blob = await asBlob(handoff.picture);
    await savePod(record.id, blob, { saved_at: record.pod.saved_at, name: 'POD' });
  }

  return record;
}