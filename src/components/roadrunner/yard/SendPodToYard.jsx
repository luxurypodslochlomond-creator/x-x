import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { mono } from '@/components/roadrunner/roadrunnerUi';
import { RR, statusInk } from '@/components/roadrunner/roadrunnerSurface';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import SignButton from '@/components/roadrunner/SignButton';
import { readJoin } from '@/components/roadrunner/yard/yardJoin';
import { sendPodToYard } from '@/components/roadrunner/yard/sendPod';

// ── THE ONE BUTTON THAT PUTS THE PAPER IN THE OFFICE ─────────────────────────
// The cab has always been able to photograph a POD and keep it. That is right for the man in
// the seat and useless to the firm: a signature in a lay-by cannot be invoiced against, and the
// office's board was reading ticks a driver typed rather than papers the office held.
//
// So this sits under the photograph, and it is deliberately the only thing in the book that
// sends a picture anywhere. It says what it is about to do before it does it, it says so again
// while it is doing it, and afterwards it says the one thing a driver actually wants to know:
// that the office has it, and when. If it did not go, it says that too, and the photograph stays
// on the phone exactly where it was — nothing is deleted by a failed send.
const line = {
  fontFamily: mono,
  fontSize: 9.5,
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  lineHeight: 1.7,
};

export default function SendPodToYard({ job, onSent }) {
  const { t } = useRoadrunnerLanguage();
  const [join] = useState(() => readJoin());
  const [busy, setBusy] = useState(false);
  const [sentAt, setSentAt] = useState('');
  const [error, setError] = useState('');

  const hasPhoto = Boolean(job?.pod);

  const send = async () => {
    setError('');
    setBusy(true);
    try {
      const answer = await sendPodToYard(join, job, {
        condition: job?.pod?.condition || '',
        note: job?.pod?.note || job?.pod_condition_note || '',
      });
      setSentAt(answer?.received_on || new Date().toISOString());
      onSent?.(answer);
    } catch (problem) {
      setError(problem.message || 'It did not go. The photograph is still on this phone.');
    } finally {
      setBusy(false);
    }
  };

  // A phone that never joined a yard has nowhere to send to, and a button that fails on a tap is
  // worse than a sentence that says why.
  if (!join?.code) {
    return (
      <div style={{ marginTop: 16, paddingTop: 14, borderTop: `1px solid ${RR.steel}` }}>
        <p style={{ ...line, color: RR.faint, margin: 0 }}>
          {t('this phone is not on a yard, so the office cannot see this paper yet.')}
        </p>
        <Link
          to="/roadrunner/yard"
          style={{ ...line, color: RR.amber, display: 'inline-block', marginTop: 8, textDecoration: 'underline' }}
        >
          {t('put this phone on the yard')}
        </Link>
      </div>
    );
  }

  return (
    <div style={{ marginTop: 16, paddingTop: 14, borderTop: `1px solid ${RR.steel}` }}>
      <p style={{ ...line, color: RR.amberDim, margin: '0 0 10px' }}>
        {t('the office cannot invoice a signature it has never seen')}
      </p>

      {sentAt ? (
        <p style={{ ...line, color: RR.signal, margin: 0 }}>
          {t('the office has it — sent {when}', {
            when: new Date(sentAt).toLocaleString('en-GB', {
              day: 'numeric',
              month: 'short',
              hour: '2-digit',
              minute: '2-digit',
            }),
          })}
        </p>
      ) : (
        <SignButton
          tone="lit"
          disabled={busy || !hasPhoto}
          onClick={send}
          style={{ width: '100%', justifyContent: 'center', padding: '14px 8px', fontSize: 13 }}
        >
          {busy
            ? t('sending the paper…')
            : hasPhoto
              ? t('send this POD to the office')
              : t('photograph it first')}
        </SignButton>
      )}

      {error ? (
        <p style={{ ...line, color: statusInk.red, margin: '10px 0 0' }}>{error}</p>
      ) : null}

      {!sentAt ? (
        <p style={{ ...line, color: RR.faint, margin: '10px 0 0' }}>
          {t('only this job goes, and only when you press it: no customer, no rate, no invoice. the photograph stays on this phone as well.')}
        </p>
      ) : null}
    </div>
  );
}