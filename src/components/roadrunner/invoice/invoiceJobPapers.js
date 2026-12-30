import { base44 } from '@/api/base44Client';
import { getPod } from '@/components/roadrunner/podStore';
import { clauseForTicket, isClaused } from '@/components/roadrunner/pod/condition';

// Only an explicit attach tap makes a private copy. No model reads the document here.
export async function copyJobPod(job) {
  const held = await getPod(job.id);
  if (!held?.blob) throw new Error('No POD file was found on this device. Open the job and add the original.');
  const extension = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'application/pdf': 'pdf' }[held.blob.type];
  const originalName = held.name || job.pod?.name || 'POD';
  const name = `POD-${String(job.job_no || job.id).replace(/[^\w-]/g, '_')}-${extension ? originalName.replace(/\.[^.]+$/, '') + '.' + extension : originalName}`;
  const file = new File([held.blob], name, { type: held.blob.type || 'application/octet-stream' });
  const { file_uri } = await base44.integrations.Core.UploadPrivateFile({ file });
  if (!file_uri) throw new Error('The private copy did not finish. Please try again.');
  // The clause travels with the picture rather than beside it: a POD that says "damaged" and a
  // POD that says nothing are two different papers, and the one that goes to the customer has to
  // be the one that was signed. Kept in the document's own record so the paper and its note can
  // never be separated in the archive.
  return { name, file_uri, kind: 'POD', source_job_id: job.id, job_no: job.job_no || '', source_saved_at: held.saved_at || '', taken_on: held.saved_at || '', added_on: new Date().toISOString(), signed_by: job.pod_signed_by || '', condition: isClaused(job) ? 'claused' : 'clean', condition_note: clauseForTicket(job) };
}