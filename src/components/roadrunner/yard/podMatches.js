import { book } from '@/components/roadrunner/bookStore';

// ── THE LAST LINK IN JAMES'S LIST ───────────────────────────────────────────
// Sam Garner's fifth note, 15 December: "Facility to link P.O.D.s to jobs automatically."
//
// Everything else on his sheet was already built — the number allocates itself, the list carries
// the traffic light, the wagon and the trailer keep their own dates, and a driver sends a paper
// with one press. The join was the piece still missing, and it is the one that matters most,
// because a POD that sits in a pile and never touches the job it proves is a paper the office
// still has to remember by hand.
//
// The join needs no decision, only a lookup: the paper already carries the job number from the
// cab, so the same number on the same sheet is the same job. Where the office has no such job,
// nothing is invented — the pile says so plainly, and that line is worth as much as a match,
// because a paper for a job nobody wrote down is exactly the thing a firm needs to find out.
export const jobForPod = (pod) => {
  const number = String(pod?.job_no || '').trim();
  if (!number) return null;
  return book.RoadrunnerJob.filter({ job_no: number })[0] || null;
};

// Ticking is idempotent on purpose: a job that already carries its POD is left alone, so this
// can run every time the pile is read without ever undoing a man's own correction.
export const tickPodsOntoJobs = (pods = []) => {
  const ticked = [];
  for (const pod of pods) {
    const job = jobForPod(pod);
    if (!job || job.pod_returned) continue;
    book.RoadrunnerJob.update(job.id, {
      pod_returned: true,
      pod_signed_by: pod.signed_by || job.pod_signed_by || '',
    });
    ticked.push(job.job_no || 'a job with no number');
  }
  return ticked;
};