import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import PaperViewer from '@/components/roadrunner/PaperViewer';
import { jobForPod, tickPodsOntoJobs } from '@/components/roadrunner/yard/podMatches';

// ── THE PILE OF PAPERS THAT ACTUALLY ARRIVED ─────────────────────────────────
// The yard's board says where the road is. This says what the firm is holding, which is the
// other half of the same question and the half an invoice depends on. Every row here is a
// photograph a driver pressed a button to send — nothing arrives by itself — so a paper being
// on this pile is itself the evidence that a man stood at a gate and did the thing.
//
// Three doors off each paper, and each one is a thing the office actually does with a POD:
// look at it, send it to somebody who is asking, or mail it to an address typed in. The last
// two matter because a POD that cannot leave the office is only half a paper — a customer
// disputing a load wants the docket, not a screenshot of a board.
const LABEL = 'text-[11px] uppercase tracking-[0.18em] text-record-muted';
const SMALL = 'text-[10px] uppercase tracking-[0.14em]';

const when = (iso) => {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
};

const CONDITION = {
  clean: { word: 'clean', ink: 'text-record-botanical' },
  damaged: { word: 'damaged', ink: 'text-record-red' },
  short: { word: 'short', ink: 'text-record-ochre' },
};

export default function YardPods({ pods = [], onChanged }) {
  const [viewing, setViewing] = useState(null);
  const [mailing, setMailing] = useState(null);
  const [address, setAddress] = useState('');
  const [busy, setBusy] = useState('');
  const [note, setNote] = useState('');
  // ── AND THE PAPER GOES ONTO ITS JOB BY ITSELF ─────────────────────────────
  // James's fifth note. The number travels with the paper, so the office does not retype
  // anything: a job on this sheet with that number gets its POD tick, once, and the line
  // underneath says which ones did. Keyed on the papers themselves so it cannot run in a loop.
  const [ticked, setTicked] = useState([]);
  const signature = pods.map((pod) => pod.id).join(',');
  useEffect(() => {
    if (!signature) return;
    setTicked(tickPodsOntoJobs(pods));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signature]);

  const sign = async (pod) => {
    const { signed_url } = await base44.integrations.Core.CreateFileSignedUrl({
      file_uri: pod.file_uri,
      expires_in: 3600,
    });
    if (!signed_url) throw new Error('That paper would not open.');
    return signed_url;
  };

  // ── SENDING IT ON, FROM A PHONE ─────────────────────────────────────────────
  // The share sheet is the honest answer to "send it anywhere": Mail, WhatsApp, Drive, AirDrop,
  // whatever the keeper already uses to send a document, with the real file attached rather than
  // a link that expires. Where a browser has no share sheet for files, the paper is downloaded
  // instead — never a dead button, and never a claim that something was sent when it was not.
  const sendOn = async (pod) => {
    setNote('');
    setBusy(pod.id);
    try {
      const url = await sign(pod);
      const response = await fetch(url);
      const blob = await response.blob();
      const file = new File([blob], pod.file_name || `pod-${pod.job_no || ''}.jpg`, {
        type: blob.type || 'image/jpeg',
      });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: `POD — job ${pod.job_no || ''}` });
      } else {
        const link = document.createElement('a');
        link.href = url;
        link.download = file.name;
        link.rel = 'noopener';
        link.click();
        setNote('No share sheet here, so it has been downloaded. Attach it to whatever you are sending.');
      }
    } catch (problem) {
      setNote(problem.message || 'That paper would not come down. Try again.');
    } finally {
      setBusy('');
    }
  };

  const mail = async (pod) => {
    setNote('');
    setBusy(pod.id);
    try {
      const { data } = await base44.functions.invoke('roadrunnerYard', {
        action: 'email_pod',
        pod_id: pod.id,
        to: address.trim(),
      });
      if (data?.error) throw new Error(data.error);
      setMailing(null);
      setAddress('');
      setNote(`Sent to ${data.to}.`);
      onChanged?.();
    } catch (problem) {
      setNote(problem.message || 'It did not send.');
    } finally {
      setBusy('');
    }
  };

  if (!pods.length) {
    return (
      <p className="mt-3 text-sm leading-relaxed text-record-muted">
        No papers have come in yet. A driver sends one himself, from the cab, when he has
        photographed a signature at a gate.
      </p>
    );
  }

  return (
    <div className="mt-3 space-y-3">
      {note ? <p className="text-xs leading-relaxed text-record-ink">{note}</p> : null}

      {ticked.length ? (
        <p className={`${SMALL} leading-relaxed text-record-botanical`}>
          Ticked onto {ticked.length} job{ticked.length === 1 ? '' : 's'} on this sheet · {ticked.join(' · ')}
        </p>
      ) : null}

      {pods.map((pod) => {
        const state = CONDITION[pod.condition];
        const job = jobForPod(pod);
        return (
          <div key={pod.id} className="rounded-sm border border-record-ink/15 bg-record-paper p-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-mono text-sm tracking-[0.08em] text-record-ink">
                  {pod.job_no || 'no job number'}
                </p>
                <p className={`mt-1 ${SMALL} text-record-muted`}>
                  {[pod.driver, pod.vehicle].filter(Boolean).join(' · ') || 'no name on the phone'}
                </p>
                <p className={`mt-1 ${SMALL} text-record-muted`}>
                  {[pod.from, pod.to].filter(Boolean).join(' → ')}
                </p>
                {/* The join, said out loud either way: a paper on a job, or a paper for a job
                    this sheet has never heard of — which is the more important of the two. */}
                <p className={`mt-1 ${SMALL} ${job ? 'text-record-botanical' : 'text-record-red'}`}>
                  {job
                    ? `On job ${job.job_no} · POD ticked`
                    : 'No job on this sheet has that number'}
                </p>
              </div>
              <div className="text-right">
                {state ? (
                  <p className={`${SMALL} font-bold ${state.ink}`}>{state.word}</p>
                ) : (
                  <p className={`${SMALL} text-record-muted`}>not stated</p>
                )}
                <p className={`mt-1 ${SMALL} text-record-muted`}>{when(pod.received_on)}</p>
              </div>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-record-ink">
              {pod.signed_by ? (
                <>Signed by <span className="font-bold">{pod.signed_by}</span></>
              ) : (
                <span className="text-record-red">No name was written at the gate.</span>
              )}
              {pod.taken_on ? ` · photographed ${when(pod.taken_on)}` : ''}
            </p>

            {pod.note ? (
              <p className="mt-1 text-xs leading-relaxed text-record-muted">“{pod.note}”</p>
            ) : null}

            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setViewing({ ...pod, kind: 'POD', name: pod.file_name || 'POD' })}
                className="rounded-sm border border-record-ink/20 px-3 py-2 text-[10px] uppercase tracking-[0.14em] text-record-ink"
              >
                Open it
              </button>
              <button
                type="button"
                onClick={() => sendOn(pod)}
                disabled={busy === pod.id}
                className="rounded-sm border border-record-ink/20 px-3 py-2 text-[10px] uppercase tracking-[0.14em] text-record-ink disabled:opacity-60"
              >
                {busy === pod.id ? 'Getting it…' : 'Send it on'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMailing(mailing === pod.id ? null : pod.id);
                  setAddress('');
                  setNote('');
                }}
                className="rounded-sm bg-record-ink px-3 py-2 text-[10px] uppercase tracking-[0.14em] text-record-paper"
              >
                Email it
              </button>
            </div>

            {mailing === pod.id ? (
              <div className="mt-3 rounded-sm border border-record-ink/15 p-3">
                <label className={`block ${LABEL}`} htmlFor={`mail-${pod.id}`}>
                  Who is asking for it
                </label>
                <input
                  id={`mail-${pod.id}`}
                  type="email"
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  placeholder="accounts@thecustomer.co.uk"
                  className="mt-1 w-full rounded-sm border border-record-ink/20 bg-record-paper px-3 py-2 text-base text-record-ink outline-none focus:border-record-ink/50"
                  autoComplete="off"
                />
                <button
                  type="button"
                  onClick={() => mail(pod)}
                  disabled={busy === pod.id || !address.trim()}
                  className="mt-2 w-full rounded-sm bg-record-ink px-3 py-2.5 text-[10px] uppercase tracking-[0.14em] text-record-paper disabled:opacity-50"
                >
                  {busy === pod.id ? 'Sending…' : 'Send the paper'}
                </button>
                <p className="mt-2 text-[10px] leading-relaxed text-record-muted">
                  The file that goes is the one the driver took. An address outside this app
                  depends on the firm having its own sending domain, so if it is refused the
                  paper is still here to download.
                </p>
              </div>
            ) : null}

            {Array.isArray(pod.sent_to) && pod.sent_to.length ? (
              <p className={`mt-2 ${SMALL} text-record-muted`}>
                Sent to {pod.sent_to.slice(-3).map((entry) => entry.to).join(' · ')}
              </p>
            ) : null}
          </div>
        );
      })}

      {viewing ? (
        <PaperViewer doc={viewing} invoice={null} onClose={() => setViewing(null)} />
      ) : null}
    </div>
  );
}