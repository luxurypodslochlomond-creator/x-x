import React, { useState } from 'react';
import { papersStopped, STOP_LAMP, STOP_WORDS } from '@/components/roadrunner/jobs/nothingMissed';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── ON THE SPOT ─────────────────────────────────────────────────────────────
// Brian, 29 December: "any anomalies must be sorted on spot so no mistakes to get paid with
// paperwork".
//
// The queue at the top of the sheet already names what is holding a paper up, and tapping a
// line opens the job — and then the job said nothing at all about it. A man had to carry the
// sentence in his head from one screen to the other, which is exactly how a tick gets missed
// and a week's money sits waiting for a photograph that was already in his pocket.
//
// So the same reading is put at the top of the job it belongs to, in the same words and the
// same lamp, with the one thing that clears it beside it: the camera, the tick, the ticket.
// Nothing new is stored and nothing new is decided — this is papersStopped, read for one job,
// with its own fix attached.
const FIX = {
  nothing: { word: 'photograph it', to: 'rr-pod' },
  bare: { word: 'photograph it', to: 'rr-pod' },
  cleared: { word: 'photograph it again', to: 'rr-pod' },
  held: { word: 'mark it returned', tick: { pod_returned: true } },
  owed: { word: 'raise the ticket', to: 'rr-ticket' },
  chasing: { word: 'mark it paid', tick: { invoice_paid: true } },
};

const goTo = (id) => {
  const node = typeof document === 'undefined' ? null : document.getElementById(id);
  if (node) node.scrollIntoView({ behavior: 'smooth', block: 'center' });
};

export default function OnTheSpot({ job, onChange, onSave, saving }) {
  const { t } = useRoadrunnerLanguage();
  const [busy, setBusy] = useState(false);
  if (!job?.id) return null;

  // The same reading the queue makes, made for this one job: the picture on the record is the
  // picture, so a job whose photograph was taken and saved is never accused of having none.
  const stop = papersStopped([job], new Set(job.pod ? [job.id] : []))[0];
  if (!stop) return null;

  const fix = FIX[stop.key] || FIX.nothing;

  const write = async () => {
    const next = { ...job, ...fix.tick };
    setBusy(true);
    onChange(next);
    try {
      await onSave(next);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rr-write-spot" style={{ borderLeftColor: STOP_LAMP[stop.key] }}>
      <span className="rr-write-spot-words">
        <span className="rr-write-spot-lamp" style={{ background: STOP_LAMP[stop.key] }} aria-hidden="true" />
        {t(stop.words || STOP_WORDS[stop.key])}
      </span>
      <button
        type="button"
        className="rr-write-spot-fix"
        disabled={busy || saving}
        onClick={() => (fix.tick ? write() : goTo(fix.to))}
      >
        {t(fix.word)}
      </button>
    </div>
  );
}