// ── THE ONE TIME THE PICTURE LEAVES THE PHONE ────────────────────────────────
// podStore.js argues, at length and correctly, that a POD should never leave the device it
// was taken on. This file is the single exception, and it exists because that argument has a
// cost the office pays: a signature that stays in a cab cannot be invoiced against, so the
// yard's board was reading ticks a driver typed rather than papers the firm actually holds.
//
// So the rule is narrowed rather than abandoned. Nothing is uploaded by itself, ever. A driver
// presses one button on one job, and only then does that job's own photograph go up — to
// private storage, reachable only through a signed link minted on demand, never to a public
// address. The customer's name, the rate and the invoice do not travel with it, so a phone
// left on a seat still gives up nothing that would let a stranger price a load.
import { base44 } from '@/api/base44Client';
import { getPod } from '@/components/roadrunner/podStore';

export async function sendPodToYard(join, job, extra = {}) {
  if (!join?.code) throw new Error('This phone is not on a yard yet.');
  if (!job?.id) throw new Error('There is no job to send a paper for.');

  const held = await getPod(job.id);
  if (!held?.blob) throw new Error('There is no photograph on this job yet.');

  // The browser hands over a Blob; the uploader insists on a File with a name, so the paper
  // arrives in the office's pile called something a person can recognise rather than "blob".
  const name = held.name || `${job.job_no || 'job'}-pod.jpg`;
  const file = new File([held.blob], name, { type: held.blob.type || 'image/jpeg' });
  const { file_uri } = await base44.integrations.Core.UploadPrivateFile({ file });
  if (!file_uri) throw new Error('The photograph did not go up. Try it again.');

  const { data } = await base44.functions.invoke('roadrunnerYard', {
    action: 'send_pod',
    code: join.code,
    phone_key: join.phone_key,
    driver: join.driver || '',
    vehicle: join.vehicle || '',
    job_no: job.job_no || '',
    from: job.from || '',
    to: job.to || '',
    signed_by: job.pod_signed_by || '',
    condition: extra.condition || '',
    note: extra.note || '',
    taken_on: held.taken_on || held.saved_at || '',
    file_uri,
    file_name: file.name,
    bytes: file.size || 0,
  });

  if (data?.error) throw new Error(data.error);
  return data;
}