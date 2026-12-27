import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import RoadrunnerPageHead from '@/components/roadrunner/RoadrunnerPageHead';
import SignButton from '@/components/roadrunner/SignButton';
import useNarrow from '@/components/roadrunner/useNarrow';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, label } from '@/components/roadrunner/roadrunnerUi';
import { LoadMark } from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { book } from '@/components/roadrunner/bookStore';
import { listPodIds } from '@/components/roadrunner/podStore';
import { byDriver, countStages, nextJobNumber } from '@/components/roadrunner/jobs/jobTraffic';
import CabLamps from '@/components/roadrunner/jobs/CabLamps';
import NothingMissed from '@/components/roadrunner/jobs/NothingMissed';
import JobRow from '@/components/roadrunner/jobs/JobRow';
import JobSheetEditor from '@/components/roadrunner/jobs/JobSheetEditor';
import TakeInJob from '@/components/roadrunner/jobs/TakeInJob';
import VoiceNotes from '@/components/roadrunner/VoiceNotes';

// ── THE JOB SHEET ────────────────────────────────────────────────────────────
// Sam Garner sent a page of handwriting on 15 December: the columns he keeps by hand, and five
// notes under them. The first two are built here, because they are the two that change what a
// morning feels like: a job allocates its own number the moment it is written, and the list
// carries a lamp so a man can see at a glance what is still owed a POD and what has been paid.
//
// Notes three, four and five have since been built, each where it belongs rather than crammed in
// here: the motor's own dates — tests, inspections, calibration, papers — live on the wagon's own
// page (/roadrunner/trucks), and the way a driver sends a POD in is the hand-off: one file, out of
// the share sheet he already uses, taken in on this sheet and landing on the job it belongs to.
//
// It lives on the device with the rest of the book (see bookStore.js): no sign-in, and it opens
// at a gate with no signal, which is where a job actually gets written down.
export default function RoadrunnerJobs() {
  const { t } = useRoadrunnerLanguage();
  const narrow = useNarrow(760);
  const { search } = useLocation();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  // Which jobs actually have a photograph sitting on this handset. `null` means the browser
  // refused the store, and the register then says nothing at all rather than accusing a man of
  // not taking a paper he took.
  const [podIds, setPodIds] = useState(null);
  const [loading, setLoading] = useState(true);
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [confirming, setConfirming] = useState(false);

  const load = async () => {
    const page = await book.RoadrunnerJob.list({ sort: '-created_date', limit: 300 });
    setJobs(Array.isArray(page) ? page : page.items || []);
    // Keys only — never a signature, never the pixels. See listPodIds() in podStore.js.
    setPodIds(await listPodIds().catch(() => null));
  };

  useEffect(() => {
    let active = true;
    setLoading(true);
    load().then(() => {
      if (!active) return;
      const id = new URLSearchParams(search).get('job');
      if (!id) { setDraft(null); return; }
      const [record] = book.RoadrunnerJob.filter({ id });
      setDraft(record || null);
      setNotice(record ? '' : 'That job is not on this phone.');
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [search]);

  const startNew = () => {
    setNotice('');
    setConfirming(false);
    setDraft({
      job_no: nextJobNumber(jobs),
      date_accepted: new Date().toISOString().slice(0, 10),
      customer: '',
      // Left empty on a new job until the motor is named, so a one-wagon book writes exactly the
      // job it always did and a fleet writes the one field that makes the book readable per unit.
      vehicle_id: '',
      vehicle_reg: '',
      from: '',
      to: '',
      via: '',
      special_instructions: '',
      custom_requirements: '',
      pod_returned: false,
      invoice_sent: false,
      invoice_paid: false,
    });
  };

  const open = (job) => {
    setNotice('');
    setConfirming(false);
    setDraft(job);
  };

  // ── SAVED WITHOUT BEING ASKED ────────────────────────────────────────────────
  // A photograph of the POD is the moment the job is finished, so the sheet is written at that
  // moment rather than waiting for a thumb to find a button afterwards. The button still works
  // and still writes exactly what is on the sheet; the override is only there so the editor can
  // hand over the job as it stands after the picture, before the screen has caught up.
  const save = async (override) => {
    const job = override || draft;
    if (!String(job.from || '').trim() || !String(job.to || '').trim()) {
      setNotice('Where from, and where to? Those two are the job.');
      return;
    }
    // A job with nobody on it has nobody to invoice, and the sheet says so at the moment it is
    // written rather than at the end of the week when the ticket cannot be raised. Not applied
    // when the sheet is written by the photograph itself: a picture taken at a gate must never be
    // refused, or the man walks away believing the paper is in the book when it is not.
    if (!override && !String(job.customer || '').trim()) {
      setNotice('Who is it for? A job with nobody on it cannot be invoiced.');
      return;
    }
    setNotice('');
    setSaving(true);
    try {
      const record = job.id
        ? await book.RoadrunnerJob.update(job.id, job)
        : await book.RoadrunnerJob.create(job);
      // Saved, and left open: a man who has just written a job usually has the next one to
      // write, and the number for it is one plate away.
      setDraft(record);
      await load();
      setNotice('On the sheet.');
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!draft?.id) return;
    await book.RoadrunnerJob.delete(draft.id);
    setConfirming(false);
    setDraft(null);
    setNotice('Off the sheet.');
    await load();
  };

  // A job handed over from a driver's phone lands on the sheet and opens, so the man who has to
  // price it is looking at the POD the moment it arrives rather than hunting for what is new.
  const tookIn = async (record) => {
    await load();
    setDraft(record);
  };

  const counts = countStages(jobs);

  return (
    <div style={{ padding: narrow ? '20px 16px 28px' : '26px 18px 40px', color: RR.bone }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <RoadrunnerPageHead
          Mark={LoadMark}
          tone="cab"
          title="jobs"
          standfirst="Every job, its paperwork and progress."
        />

        {/* ── THE EASIEST WAY IN ──────────────────────────────────────────────
            Brian, 27 December: "easiest way in world missing bro... vintage voice notes if
            needed so boss or cowboy can remember". A form is not the way in; saying it out loud
            in the cab is. One button, no title to invent, and the note stays on this phone with
            the time it was made. */}
        <VoiceNotes />

        {confirming ? (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: 10,
              padding: '11px 12px',
              marginBottom: 16,
              background: RR.panel,
              border: `1px solid ${RR.steel}`,
              borderLeft: `3px solid ${RR.signRed}`,
              borderRadius: 3,
            }}
          >
            <span style={{ flex: '1 1 190px', minWidth: 0, fontSize: 13, lineHeight: 1.55, color: RR.dim }}>
              {t('take {number} off the sheet?', { number: draft?.job_no || t('this job') })}
            </span>
            <SignButton size="sm" tone="stop" onClick={remove}>
              {t('take it off')}
            </SignButton>
            <SignButton size="sm" tone="quiet" onClick={() => setConfirming(false)}>
              {t('keep it')}
            </SignButton>
          </div>
        ) : null}

        {notice && !draft ? (
          <div style={{ borderLeft: `2px solid ${RR.amber}`, paddingLeft: 11, fontSize: 13, lineHeight: 1.55, marginBottom: 18, color: RR.dim }}>
            {t(notice)}
          </div>
        ) : null}

        {draft ? (
          <JobSheetEditor
            draft={draft}
            onChange={setDraft}
            onSave={save}
            onBack={() => {
              setDraft(null);
              setConfirming(false);
              if (search) navigate('/roadrunner/jobs', { replace: true });
            }}
            onDelete={() => setConfirming(true)}
            saving={saving}
            notice={notice}
          />
        ) : loading ? (
          <div style={{ ...label, padding: '40px 0' }}>{t('loading the sheet…')}</div>
        ) : jobs.length === 0 ? (
          <>
            <div style={{ fontFamily: condensed, fontSize: narrow ? 23 : 20, fontWeight: 800, lineHeight: 1.25, letterSpacing: '-0.01em', maxWidth: '22ch' }}>
              {t('no jobs yet')}
            </div>
            <div style={{ fontSize: 13.5, lineHeight: 1.65, color: RR.dim, marginTop: 9, maxWidth: '34ch' }}>
              {t('Add a job, or import one sent from another device.')}
            </div>
            <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              <SignButton tone="lit" onClick={startNew}>
                {t('new job')}
              </SignButton>
              {/* A driver's finished job can arrive before a man has written one himself. */}
              <TakeInJob onTaken={tookIn} />
            </div>
          </>
        ) : (
          <>
            {/* The week's state, read off the dash before a single line of the sheet. */}
            <CabLamps counts={counts} drivers={byDriver(jobs)} narrow={narrow} />

            {/* Where every unpaid paper has stopped, and for how long. Read off the ticks
                above and the photographs on this phone — it holds no facts of its own. */}
            {podIds ? <NothingMissed jobs={jobs} podIds={podIds} onOpen={open} narrow={narrow} /> : null}

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <span style={{ ...label, flex: 1 }}>{t('the sheet')}</span>
              <TakeInJob onTaken={tookIn} />
              <SignButton size="sm" tone="lit" onClick={startNew}>
                {t('new job')}
              </SignButton>
            </div>

            <div style={{ borderTop: `1px solid ${RR.steel}` }}>
              {jobs.map((job) => (
                <JobRow key={job.id} job={job} onOpen={open} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}