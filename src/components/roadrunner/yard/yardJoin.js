// ── WHAT A CAB SENDS, AND WHAT IT NEVER SENDS ────────────────────────────────
// The packet is the whole design, so it is worth saying what is not in it. No customer, no
// rate, no invoice total, no note, no photograph, no name of anybody the driver works for.
// A board that carried those would leak a customer's paperwork the day a phone was left on a
// seat, and the office does not need them to see that nothing has been missed.
//
// What is in it is the state of the road: who is driving, which motor, which job, which of the
// three ticks are on it, how many jobs carry today's date, and when this phone last spoke.
// That is enough for a keeper to say "Barry's POD is still out" from a kitchen table, which is
// the entire job this wire has to do.
import { bookJobs } from '@/components/roadrunner/bookStore';
import { jobStage, driverOf } from '@/components/roadrunner/jobs/jobTraffic';
import { base44 } from '@/api/base44Client';

const KEY = 'roadrunner:yard:v1';

export const readJoin = () => {
  try {
    const held = JSON.parse(localStorage.getItem(KEY) || 'null');
    return held?.code && held?.phone_key ? held : null;
  } catch {
    return null;
  }
};

export const saveJoin = (join) => {
  localStorage.setItem(KEY, JSON.stringify(join));
  return join;
};

export const leaveYard = () => localStorage.removeItem(KEY);

export const joinLink = (code) =>
  `${typeof window === 'undefined' ? '' : window.location.origin}/roadrunner/yard?join=${code}`;

const dayOf = (value) => String(value || '').slice(0, 10);
const today = () => new Date().toISOString().slice(0, 10);
const RANK = { red: 3, amber: 2, green: 1, off: 0 };

// A man's own jobs, today's first. A book with no names in it is not a book with a hole in it,
// so a driver who joined without typing a name is read as the man holding the phone — exactly
// the way the sheet already reads a blank name.
export const packetFromBook = (join) => {
  const jobs = bookJobs.list({ sort: '-created_date', limit: 80 }) || [];
  const who = String(join?.driver || '').trim().toLowerCase();
  const mine = jobs.filter((job) => {
    const name = driverOf(job).toLowerCase();
    return who ? name === who : !name;
  });

  const onTheDay = mine.filter((job) => dayOf(job.date) === today());
  const working = onTheDay.length ? onTheDay : mine.slice(0, 3);
  const open = working.filter((job) => !job.invoice_paid);
  const current = open[0] || working[0] || null;
  const lamp = working.reduce((worst, job) => {
    const light = jobStage(job).lamp;
    return RANK[light] > RANK[worst] ? light : worst;
  }, 'off');

  return {
    driver: String(join?.driver || '').slice(0, 60),
    vehicle: String(join?.vehicle || '').slice(0, 20).toUpperCase(),
    job_no: String(current?.job_no || '').slice(0, 40),
    from: String(current?.collection || current?.from || '').slice(0, 60),
    to: String(current?.delivery || current?.to || '').slice(0, 60),
    lamp,
    pod: current?.pod_returned === true,
    invoiced: current?.invoice_sent === true,
    paid: current?.invoice_paid === true,
    jobs_today: working.length,
  };
};

export const sendToYard = async (join, packet) => {
  const { data } = await base44.functions.invoke('roadrunnerYard', {
    action: 'push',
    code: join.code,
    phone_key: join.phone_key,
    ...packet,
  });
  if (!data || data.error) throw new Error(data?.error || 'The yard did not answer.');
  return data;
};

// The office end. Both calls answer with the yard itself, so the page never has to guess
// whether a code exists before it shows one.
export const openYard = async () => {
  const { data } = await base44.functions.invoke('roadrunnerYard', { action: 'open' });
  if (!data || data.error) throw new Error(data?.error || 'The yard could not be opened.');
  return data.yard;
};

// The day a man leaves. The only way to take a phone off the yard, and it takes every phone
// off with it — see the warning the page prints before it fires.
export const rotateYard = async () => {
  const { data } = await base44.functions.invoke('roadrunnerYard', { action: 'rotate' });
  if (!data || data.error) throw new Error(data?.error || 'The code could not be changed.');
  return data.yard;
};

export const readYard = async () => {
  const { data } = await base44.functions.invoke('roadrunnerYard', { action: 'read' });
  if (!data || data.error) throw new Error(data?.error || 'The road could not be read.');
  return { yard: data.yard || null, roads: data.roads || [], now: data.now || new Date().toISOString() };
};