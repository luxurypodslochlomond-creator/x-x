import React, { useEffect, useState } from 'react';
import RoadrunnerPageHead from '@/components/roadrunner/RoadrunnerPageHead';
import SignButton from '@/components/roadrunner/SignButton';
import useNarrow from '@/components/roadrunner/useNarrow';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed, label, mono } from '@/components/roadrunner/roadrunnerUi';
import { LoadMark } from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { book } from '@/components/roadrunner/bookStore';
import { countStages, nextJobNumber, LAMP } from '@/components/roadrunner/jobs/jobTraffic';
import JobRow from '@/components/roadrunner/jobs/JobRow';
import JobSheetEditor from '@/components/roadrunner/jobs/JobSheetEditor';

// ── THE JOB SHEET ────────────────────────────────────────────────────────────
// Sam Garner sent a page of handwriting on 15 December: the columns he keeps by hand, and five
// notes under them. The first two are built here, because they are the two that change what a
// morning feels like: a job allocates its own number the moment it is written, and the list
// carries a lamp so a man can see at a glance what is still owed a POD and what has been paid.
//
// Notes three, four and five — tachograph and maintenance records, the best way for a driver to
// send a POD in, and PODs finding their own job — are not guessed at here. They need a decision
// about where that data comes from, and a guess dressed as a feature is worse than a blank.
//
// It lives on the device with the rest of the book (see bookStore.js): no sign-in, and it opens
// at a gate with no signal, which is where a job actually gets written down.
const LIGHTS = [
  { key: 'red', word: 'POD outstanding' },
  { key: 'amber', word: 'work in hand' },
  { key: 'green', word: 'paid' },
];

export default function RoadrunnerJobs() {
  const { t } = useRoadrunnerLanguage();
  const narrow = useNarrow(760);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [confirming, setConfirming] = useState(false);

  const load = async () => {
    const page = await book.RoadrunnerJob.list({ sort: '-created_date', limit: 300 });
    setJobs(Array.isArray(page) ? page : page.items || []);
  };

  useEffect(() => {
    load().finally(() => setLoading(false));
  }, []);

  const startNew = () => {
    setNotice('');
    setConfirming(false);
    setDraft({
      job_no: nextJobNumber(jobs),
      date_accepted: new Date().toISOString().slice(0, 10),
      customer: '',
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

  const save = async () => {
    if (!String(draft.from || '').trim() || !String(draft.to || '').trim()) {
      setNotice('Where from, and where to? Those two are the job.');
      return;
    }
    setNotice('');
    setSaving(true);
    try {
      const record = draft.id
        ? await book.RoadrunnerJob.update(draft.id, draft)
        : await book.RoadrunnerJob.create(draft);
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

  const counts = countStages(jobs);

  return (
    <div style={{ padding: narrow ? '14px 14px 96px' : '26px 18px 40px', color: RR.bone }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <RoadrunnerPageHead
          Mark={LoadMark}
          tone="cab"
          title="the job sheet"
          standfirst="Every job accepted, on one sheet, with its own number and a lamp that says how far along it is."
        />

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
            <span style={{ flex: '1 1 190px', minWidth: 0, fontSize: 13, lineHeight: 1.55, color: 'rgba(245,242,234,0.82)' }}>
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
          <div style={{ borderLeft: `2px solid ${RR.amber}`, paddingLeft: 11, fontSize: 13, lineHeight: 1.55, marginBottom: 18, color: 'rgba(245,242,234,0.82)' }}>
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
              {t('no jobs on the sheet yet')}
            </div>
            <div style={{ fontSize: 13.5, lineHeight: 1.65, color: RR.dim, marginTop: 9, maxWidth: '34ch' }}>
              {t('the first one takes its own number the moment you write it.')}
            </div>
            <div style={{ marginTop: 18 }}>
              <SignButton tone="lit" onClick={startNew}>
                {t('new job')}
              </SignButton>
            </div>
          </>
        ) : (
          <>
            {/* ── THE LIGHTS, COUNTED ──
                The list's traffic light, added up: how many jobs are still owed a POD, how many
                are in hand, how many are paid. Three numbers and three lamps, no chart. */}
            <div style={{ display: 'flex', gap: narrow ? 8 : 14, flexWrap: 'wrap', marginBottom: 18 }}>
              {LIGHTS.map((light) => (
                <div
                  key={light.key}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '9px 12px',
                    border: `1px solid ${RR.steel}`,
                    borderRadius: 3,
                    background: RR.panel,
                  }}
                >
                  <span
                    aria-hidden
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: LAMP[light.key],
                      boxShadow: `0 0 8px ${LAMP[light.key]}`,
                    }}
                  />
                  <span style={{ fontFamily: mono, fontSize: 15, fontWeight: 800, color: RR.bone }}>{counts[light.key]}</span>
                  <span style={{ fontFamily: mono, fontSize: 8.5, letterSpacing: '0.13em', textTransform: 'uppercase', color: RR.faint }}>
                    {t(light.word)}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <span style={{ ...label, flex: 1 }}>{t('the sheet')}</span>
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