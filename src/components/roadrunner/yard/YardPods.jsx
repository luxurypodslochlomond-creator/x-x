import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import PaperViewer from '@/components/roadrunner/PaperViewer';
import { jobForPod, tickPodsOntoJobs } from '@/components/roadrunner/yard/podMatches';
import { YARD, card, label, small, primary, quiet, field, numberFont } from '@/components/roadrunner/yard/yardInk';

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
//
// Set on the yard's dark plate, like the road above it: a keeper reads this at night, and the
// paper's number is the figure, not the paragraph around it.
const CONDITION = {
  clean: { word: 'clean', ink: YARD.good },
  damaged: { word: 'damaged', ink: YARD.stop },
  short: { word: 'short', ink: YARD.warn },
};

const when = (iso) => {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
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
    return <p style={{ ...small, color: YARD.faint, marginTop: 10 }}>A driver sends one from the cab</p>;
  }

  return (
    <div style={{ display: 'grid', gap: 10, marginTop: 10 }}>
      {note ? (
        <p style={{ ...small, color: YARD.ink, textTransform: 'none', letterSpacing: '0.02em' }}>{note}</p>
      ) : null}

      {ticked.length ? (
        <p style={{ ...small, color: YARD.good }}>
          Ticked onto {ticked.length} job{ticked.length === 1 ? '' : 's'} · {ticked.join(' · ')}
        </p>
      ) : null}

      {pods.map((pod) => {
        const state = CONDITION[pod.condition];
        const job = jobForPod(pod);
        return (
          <div key={pod.id} style={card}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
              <div style={{ minWidth: 0 }}>
                <p style={{ fontFamily: numberFont, fontSize: 17, letterSpacing: '0.08em', color: YARD.ink, margin: 0 }}>
                  {pod.job_no || 'no number'}
                </p>
                <p style={{ ...small, color: YARD.faint, marginTop: 4 }}>
                  {[pod.driver, pod.vehicle].filter(Boolean).join(' · ') || 'no name on the phone'}
                </p>
                <p style={{ ...small, color: YARD.faint, marginTop: 2 }}>
                  {[pod.from, pod.to].filter(Boolean).join(' → ')}
                </p>
                {/* The join, said out loud either way: a paper on a job, or a paper for a job
                    this sheet has never heard of — which is the more important of the two. */}
                <p style={{ ...small, color: job ? YARD.good : YARD.stop, marginTop: 6 }}>
                  {job ? `On job ${job.job_no} · POD ticked` : 'No job on this sheet has that number'}
                </p>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <p style={{ ...small, color: state ? state.ink : YARD.faint, fontWeight: 700 }}>
                  {state ? state.word : 'not stated'}
                </p>
                <p style={{ ...small, color: YARD.faint, marginTop: 4 }}>{when(pod.received_on)}</p>
              </div>
            </div>

            <div style={{ marginTop: 10, borderTop: `1px solid ${YARD.steel}`, paddingTop: 10 }}>
              <p style={{ ...small, color: pod.signed_by ? YARD.dim : YARD.stop, textTransform: 'none', letterSpacing: '0.02em' }}>
                {pod.signed_by ? (
                  <>Signed by <strong style={{ color: YARD.ink }}>{pod.signed_by}</strong></>
                ) : (
                  'No name written at the gate'
                )}
                {pod.taken_on ? ` · ${when(pod.taken_on)}` : ''}
              </p>
              {pod.note ? (
                <p style={{ ...small, color: YARD.faint, marginTop: 4, textTransform: 'none', letterSpacing: '0.02em' }}>
                  “{pod.note}”
                </p>
              ) : null}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
              <button
                type="button"
                onClick={() => setViewing({ ...pod, kind: 'POD', name: pod.file_name || 'POD' })}
                style={{ ...quiet, width: 'auto', flex: 1, minWidth: 90 }}
              >
                Open it
              </button>
              <button
                type="button"
                onClick={() => sendOn(pod)}
                disabled={busy === pod.id}
                style={{ ...quiet, width: 'auto', flex: 1, minWidth: 90, opacity: busy === pod.id ? 0.6 : 1 }}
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
                style={{ ...primary, width: 'auto', flex: 1, minWidth: 90, padding: '12px 10px', fontSize: 12 }}
              >
                Email it
              </button>
            </div>

            {mailing === pod.id ? (
              <div style={{ marginTop: 12, borderTop: `1px solid ${YARD.steel}`, paddingTop: 12 }}>
                <label style={label} htmlFor={`mail-${pod.id}`}>
                  Who is asking
                </label>
                <input
                  id={`mail-${pod.id}`}
                  type="email"
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  placeholder="accounts@thecustomer.co.uk"
                  style={field}
                  autoComplete="off"
                />
                <button
                  type="button"
                  onClick={() => mail(pod)}
                  disabled={busy === pod.id || !address.trim()}
                  style={{ ...primary, marginTop: 8, padding: '12px 10px', fontSize: 12, opacity: busy === pod.id || !address.trim() ? 0.5 : 1 }}
                >
                  {busy === pod.id ? 'Sending…' : 'Send the paper'}
                </button>
                <p style={{ ...small, color: YARD.faint, marginTop: 8, textTransform: 'none', letterSpacing: '0.02em' }}>
                  An address outside this app depends on the firm's own sending domain. If it is refused, the paper is still here to download.
                </p>
              </div>
            ) : null}

            {Array.isArray(pod.sent_to) && pod.sent_to.length ? (
              <p style={{ ...small, color: YARD.faint, marginTop: 8 }}>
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