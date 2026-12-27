import React, { useState } from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import SignButton from '@/components/roadrunner/SignButton';
import { sendJobOn } from '@/components/roadrunner/jobHandoff';

// ── THE JOB LEAVES THE PHONE IT WAS FINISHED ON ──────────────────────────────
// This sits directly under the POD, because that is the moment it is worth anything: the man
// has just photographed the signature, and the thing he wants is for the office to have it
// without him explaining anything down a phone.
//
// One press, and the phone does the rest — the share sheet he already uses, with the job and
// the picture inside one file. Nothing is sent anywhere by itself, nothing is uploaded, and no
// link survives the send: the picture travels because a person pressed the plate.
export default function SendJobOn({ job }) {
  const { t } = useRoadrunnerLanguage();
  const [state, setState] = useState('');
  const [busy, setBusy] = useState(false);

  // A job with no picture yet has nothing to hand over: the POD is the reason it travels.
  if (!job?.id || !job?.pod?.saved_at) return null;

  const send = async () => {
    setBusy(true);
    setState('');
    try {
      const result = await sendJobOn(job);
      setState(result === 'cancelled' ? '' : result === 'shared' ? 'on its way' : 'saved to the phone — send it on from there');
    } catch (error) {
      setState(error?.message || 'it could not be sent from this phone');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ marginTop: 12 }}>
      <SignButton size="sm" tone="plate" onClick={send} disabled={busy}>
        {busy ? t('packing it up…') : t('send it on to the office')}
      </SignButton>
      <div
        style={{
          marginTop: 7,
          fontFamily: mono,
          fontSize: 9,
          letterSpacing: '0.1em',
          lineHeight: 1.6,
          textTransform: 'uppercase',
          color: state && state !== 'on its way' ? RR.amberDim : RR.faint,
        }}
      >
        {state ? t(state) : t('the job and the picture travel together — only when you press this')}
      </div>
    </div>
  );
}