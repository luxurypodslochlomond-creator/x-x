import React, { useEffect, useRef, useState } from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { label, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import SignButton from '@/components/roadrunner/SignButton';
import { savePod, getPod, deletePod } from '@/components/roadrunner/podStore';
import { pictureFaults, jobPaperFaults } from '@/components/roadrunner/pod/pictureChecks';
import ClausedDrop from '@/components/roadrunner/pod/ClausedDrop';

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
export default function PodCapture({ jobId, job, pod, onCaptured, onCleared, onSigned, onChange, onSave }) {
  const { t } = useRoadrunnerLanguage();
  const inputRef = useRef(null);
  const [thumb, setThumb] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  // What was wrong with the picture, measured on this phone the moment it was taken.
  const [faults, setFaults] = useState([]);
  // How many earlier photographs are still on the phone underneath this one. A re-take never
  // replaces the first shot — see savePod — and the driver is told so, because "is that the only
  // copy?" is the question a man asks when a customer disputes a signature six weeks later.
  const [keptBefore, setKeptBefore] = useState(0);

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
        setKeptBefore(record.earlier?.length || 0);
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
      // Measured before it is kept, so the finding travels with the record: the driver is told
      // at the gate, and the office sees the same sentence later instead of a green lamp over
      // a photograph nobody can read. Ten milliseconds, on this phone, with no signal.
      // Nothing is thrown away because it scored badly — a picture taken at a gate is the only
      // copy there is.
      const found = await pictureFaults(file).catch(() => []);
      const saved = await savePod(jobId, file, { name: file.name || 'POD', saved_at, original: true });
      setFaults(found);
      setKeptBefore(saved?.earlier?.length || 0);
      await onCaptured({ saved_at, name: file.name || 'POD', bytes: file.size, original: true, faults: found });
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
      setKeptBefore(0);
      await onCleared();
    } catch (failure) {
      setError(t(failure.message || 'That picture could not be taken off. Try again.'));
    } finally {
      setBusy(false);
    }
  };

  // The photograph's faults and the load's own faults, in one list: what is missing from the
  // paper, and what is missing from the load the paper has to name.
  const notes = [...faults, ...jobPaperFaults(job)];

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

          {notes.length ? (
            <div role="status" style={{ marginTop: 10, borderLeft: `2px solid ${RR.amber}`, paddingLeft: 9 }}>
              <div style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: RR.amberDim, marginBottom: 5 }}>
                {t('check this before you leave')}
              </div>
              {notes.map((note) => (
                <div key={note} style={{ fontSize: 12.5, lineHeight: 1.55, color: RR.bone }}>· {t(note)}</div>
              ))}
            </div>
          ) : null}

          {/* ── WHO SIGNED FOR IT ─────────────────────────────────────────────────
              The one fact on a POD that a picture cannot supply and a machine cannot read:
              the name of the hand that signed. It went missing because nothing ever asked,
              and a scrawl with no name beside it is a paper a customer can shrug at. It is
              typed here, at the gate, beside the photograph — and the check underneath says
              so plainly while it is still empty. */}
          <label style={{ display: 'block', marginTop: 12 }}>
            <span style={{ ...label, display: 'block', marginBottom: 6 }}>{t('who signed for it')}</span>
            <input
              type="text"
              value={job?.pod_signed_by || ''}
              onChange={(event) => onSigned?.(event.target.value)}
              placeholder={t('the name on the paper')}
              autoComplete="off"
              style={{
                width: '100%',
                background: 'transparent',
                border: 'none',
                borderBottom: `1px solid ${RR.steel}`,
                padding: '7px 2px',
                color: RR.bone,
                fontSize: 16,
                outline: 'none',
              }}
            />
          </label>

          {/* ── HOW IT CAME OFF ───────────────────────────────────────────────────
              A signature proves somebody took the load. It does not prove the load was whole,
              and the two are different questions at different times: the signature is asked
              about in March, the damage is asked about the same afternoon. So the clause sits
              here, between the name and the picture, and the picture is what stands behind it. */}
          <ClausedDrop job={job} onChange={onChange} onSave={onSave} />

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: thumb ? 10 : 8 }}>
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

          {/* ── WHAT HAPPENED BEFORE THIS PICTURE ────────────────────────────────
              Two facts the sheet used to keep quiet about, and both are the kind a customer
              asks about in March. A re-take leaves the first photograph on the phone, so the
              driver is told nothing was lost. And a POD that was taken off leaves a mark on
              the job, so the sheet never looks like a load that was never proved — it says a
              paper was here, and the day it came off. */}
          {thumb && keptBefore ? (
            <p style={{ margin: '4px 0 0', fontFamily: mono, fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: RR.faint, lineHeight: 1.7 }}>
              {t('kept {n} before this one — nothing was thrown away', { n: keptBefore })}
            </p>
          ) : null}
          {!thumb && job?.pod_cleared?.at ? (
            <p style={{ margin: '6px 0 0', fontFamily: mono, fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: RR.amberDim, lineHeight: 1.7 }}>
              {t('a POD was here and was taken off on {day} — the job keeps that on its record', {
                day: new Date(job.pod_cleared.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }),
              })}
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