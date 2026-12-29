import React, { useEffect, useRef, useState } from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { label, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import SignButton from '@/components/roadrunner/SignButton';
import { savePod, getPod, deletePod } from '@/components/roadrunner/podStore';

// ── THE POD, AS A PICTURE ON THE PHONE ───────────────────────────────────────
// James's fourth note, 15 December: "the best way for a driver to send a POD in". The
// best way is that he does not send it. He stands at the back of the trailer, takes one
// picture of the signed sheet, and it is done: the job's lamp goes green, and the photograph
// sits on the phone beside the book it belongs to.
//
// Nothing is uploaded. There is no bucket, no link, no copy of somebody's signature on a
// server of ours — the picture never leaves the handset it was taken on, which is the only
// promise about a signature worth making. The line under the button says exactly that, in
// small type, because a promise nobody can read is a promise nobody can hold us to.
//
// Taking the picture ticks "POD returned" on the job, because that is what has happened. Taking
// it off unticks it, because a lamp that says POD is in when the POD is not there is worse
// than no lamp at all.
export default function PodCapture({ jobId, pod, onCaptured, onCleared }) {
  const { t } = useRoadrunnerLanguage();
  const inputRef = useRef(null);
  const [thumb, setThumb] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  // The photograph is read back out of the device's own store when the sheet opens, so a job
  // photographed in a yard opens with its POD on it a month later, with no signal and no fetch.
  useEffect(() => {
    let url = '';
    let live = true;
    setThumb('');
    if (!jobId) return undefined;
    getPod(jobId)
      .then((record) => {
        if (!live || !record?.blob) return;
        url = URL.createObjectURL(record.blob);
        setThumb(url);
      })
      .catch(() => { if (live) setError(t('The POD store could not be opened. Its files have not been checked.')); });
    return () => {
      live = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [jobId, pod?.saved_at]);

  const take = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file || !jobId) return;
    setBusy(true);
    setError('');
    try {
      const saved_at = new Date().toISOString();
      await savePod(jobId, file, { name: file.name || 'POD', saved_at, original: true });
      await onCaptured({ saved_at, name: file.name || 'POD', bytes: file.size, original: true });
    } catch (failure) {
      setError(t(failure.message || 'That picture could not be kept. Try again, or take it with the camera.'));
    } finally {
      setBusy(false);
    }
  };

  const clear = async () => {
    if (!jobId) return;
    setBusy(true);
    setError('');
    try {
      await deletePod(jobId);
      setThumb('');
      await onCleared();
    } catch (failure) {
      setError(t(failure.message || 'That picture could not be taken off. Try again.'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <span style={{ ...label, display: 'block', marginBottom: 8 }}>{t('the POD')}</span>

      {!jobId ? (
        <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.6, color: RR.faint }}>
          {t('save the job first, and the picture has somewhere to sit.')}
        </p>
      ) : (
        <>
          {thumb ? (
            <img
              src={thumb}
              alt={t('the POD for this job')}
              style={{
                display: 'block',
                width: '100%',
                maxHeight: 220,
                objectFit: 'contain',
                border: `1px solid ${RR.steel}`,
                borderRadius: 2,
                background: '#000',
              }}
            />
          ) : null}

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: thumb ? 10 : 0 }}>
            <SignButton tone="lit" onClick={() => inputRef.current?.click()} disabled={busy}>
              {busy ? t('keeping it…') : thumb ? t('take another') : t('photograph the POD')}
            </SignButton>
            {thumb ? (
              <SignButton tone="quiet" onClick={clear} disabled={busy}>
                {t('take it off')}
              </SignButton>
            ) : null}
          </div>

          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={take}
            style={{ display: 'none' }}
          />

          <p
            style={{
              margin: '9px 0 0',
              fontFamily: mono,
              fontSize: 9,
              letterSpacing: '0.1em',
              lineHeight: 1.7,
              textTransform: 'uppercase',
              color: RR.faint,
            }}
          >
            {t('Original kept on this device. Not sent to the office. Attaching it to an invoice makes a private uploaded copy.')}
          </p>

          {pod?.saved_at ? (
            <p
              style={{
                margin: '6px 0 0',
                fontFamily: mono,
                fontSize: 9,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: RR.amberDim,
              }}
            >
              {t('taken')}{' '}
              {new Date(pod.saved_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: '2-digit' })}
            </p>
          ) : null}
        </>
      )}

      {error ? (
        <p role="alert" style={{ margin: '8px 0 0', fontSize: 12.5, lineHeight: 1.6, color: RR.signRed }}>
          {error}
        </p>
      ) : null}
    </div>
  );
}