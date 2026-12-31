import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import SheetHead from '@/components/roadrunner/sheet/SheetHead';
import SheetDocket from '@/components/roadrunner/sheet/SheetDocket';
import SheetBlock from '@/components/roadrunner/sheet/SheetBlock';
import SheetCut, { cutJobs } from '@/components/roadrunner/sheet/SheetCut';
import BookSafety from '@/components/roadrunner/BookSafety';
import { invoiceByJob } from '@/components/roadrunner/sheet/whatsBlocking';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { book } from '@/components/roadrunner/bookStore';
import { listPodIds } from '@/components/roadrunner/podStore';
import { nextJobNumber } from '@/components/roadrunner/jobs/jobTraffic';
import JobSheetEditor from '@/components/roadrunner/jobs/JobSheetEditor';
import TakeInJob from '@/components/roadrunner/jobs/TakeInJob';
import VoiceNotes from '@/components/roadrunner/VoiceNotes';
import { LoadMark } from '@/components/roadrunner/RoadrunnerMarks';
// ── THE HAZARDS BELONG TO THE LOADS ──────────────────────────────────────────
// The board was on the front door, which was the wrong room twice over: it reads his own book
// and counts his own loads ("2 · of your loads meet this"), and it is inked in the record's
// paper colours — so on a painted sign it read as lost rather than as wrong. It sits at the
// foot of the sheet now, under the loads it is talking about.
import HazardsPlate from '@/components/roadrunner/HazardsPlate';

// ── THE JOB SHEET ────────────────────────────────────────────────────────────
// James sent a page of handwriting on 15 December: the columns he keeps by hand, and five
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
//
// ── AND IT IS A SHEET NOW, NOT A SCREEN ──────────────────────────────────────
// Brian, 29 December: "these are standard designs tonight we could be coolasfuck for right
// reasons bri and beyond any standard nonsens". Everything here had been arranged the way
// software is arranged — a card of lamps, a bordered panel of warnings, a list of rows, a
// button in a corner — under a rail of six marks. All of that is gone. What is left is the
// order the page is actually read in: the name of the work, the way in, the tally, what has
// stopped, and the jobs one under another with a rule that fills as the money moves. No
// logic changed — the same ticks, the same store, the same numbers. Only the shape.
export default function RoadrunnerJobs() {
  const { t } = useRoadrunnerLanguage();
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
  // Which motor or trailer the sheet is being read through. 'all' is the sheet as it was.
  const [cut, setCut] = useState('all');
  // The other shelves on the same phone: the tickets that bill the work, the wagons and the
  // men. Read here so the sheet can join a job to all three without anything being typed
  // twice — see whatsBlocking.js for what the join is and is not allowed to say.
  const [shelves, setShelves] = useState({ invoices: [], vehicles: [], drivers: [] });

  const load = async () => {
    const page = await book.RoadrunnerJob.list({ sort: '-created_date' });
    setJobs(Array.isArray(page) ? page : page.items || []);
    // Keys only — never a signature, never the pixels. See listPodIds() in podStore.js.
    setPodIds(await listPodIds().catch(() => null));
    setShelves({
      invoices: book.RoadrunnerInvoice.list(),
      vehicles: book.RoadrunnerVehicle.list(),
      drivers: book.RoadrunnerDriver.list(),
    });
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
      // And the other half of the load, left empty on a book with no trailers on it.
      trailer_id: '',
      trailer_reg: '',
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
      setDraft(book.RoadrunnerJob.filter({ id: record.id })[0] || record);
      await load();
      setNotice('Saved on this device.');
      return record;
    } catch (error) {
      setNotice(error.message || 'The job did not save. Please try again.');
      return null;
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

  const back = () => {
    setDraft(null);
    setConfirming(false);
    if (search) navigate('/roadrunner/jobs', { replace: true });
  };

  // The ticket that bills each job, found by the job number its own lines carry. It is the one
  // join between the sheet and the book, and it needs nothing typed twice.
  const carried = invoiceByJob(shelves.invoices, jobs);

  // A cut can outlive the job that made it — a wagon sold, a job taken off the sheet — and the
  // sheet then shows everything again rather than an empty page with a word still lit up on it.
  const shown = cutJobs(jobs, cut);
  const reading = shown.length || cut === 'all' ? shown : jobs;

  return (
    <div className="rr-sheet">
      <div className="rr-sheet-inner">
        {draft ? (
          <>
            <button type="button" className="rr-sheet-back" onClick={back}>
              <span aria-hidden="true">←&nbsp;</span>{t('the sheet')}
            </button>

            {confirming ? (
              <div className="rr-sheet-confirm">
                <span>{t('take {number} off the sheet?', { number: draft?.job_no || t('this job') })}</span>
                <button type="button" className="rr-sheet-danger" onClick={remove}>{t('take it off')}</button>
                <button type="button" className="rr-sheet-quiet" onClick={() => setConfirming(false)}>{t('keep it')}</button>
              </div>
            ) : null}

            <JobSheetEditor
              draft={draft}
              onChange={setDraft}
              onSave={save}
              onBack={back}
              onDelete={() => setConfirming(true)}
              saving={saving}
              notice={notice}
            />
          </>
        ) : (
          <>
            <SheetHead
              Mark={LoadMark}
              kicker={jobs.length ? t('{count} on the sheet', { count: jobs.length }) : t('the sheet')}
              title="jobs"
              line="Every job, its paperwork and progress."
            />

            {notice ? <p className="rr-sheet-notice">{t(notice)}</p> : null}

            {!loading && jobs.length === 0 ? (
              <div className="rr-sheet-empty">
                <p className="rr-sheet-empty-title">{t('no jobs yet')}</p>
                <p className="rr-sheet-empty-line">{t('Add a job, or import one sent from another device.')}</p>
              </div>
            ) : null}

            {/* ── THE ONE FLAT INK ON THE SHEET ────────────────────────────────
                The way in is a band across the page, not a button in a corner: it is the
                only filled shape here, so a man never has to work out which of six things
                is the one to press. */}
            <button type="button" className="rr-sheet-new" onClick={startNew}>
              <span>{t('new job')}</span>
              <span aria-hidden="true">→</span>
            </button>

            {/* ── THE EASIEST WAY IN ───────────────────────────────────────────
                A form is not the way in; saying it out loud in the cab is. The note stays
                on this phone with the time it was made. */}
            <VoiceNotes />

            <div className="rr-sheet-tools">
              <TakeInJob onTaken={tookIn} tone="paper" />
            </div>

            {loading ? (
              <div className="rr-sheet-sub"><span>{t('loading the sheet…')}</span></div>
            ) : (
              <>
                {/* ── ONE READING, NOT TWO ────────────────────────────────────────
                    There were three figures in a row and then a list of the stopped
                    papers underneath: a count, and then the names. Two blocks saying
                    one thing in two languages, which is why the light read as a
                    dashboard and the list read as a complaint.

                    There is one queue now, and the light is the order it is read in —
                    no paper at all first, money out and waiting last. Every line is
                    joined to the wagon, the hand, the days it has been stuck and the
                    ticket that bills it, all read off this phone and nothing invented. */}
                <SheetBlock
                  jobs={jobs}
                  podIds={podIds}
                  invoices={shelves.invoices}
                  vehicles={shelves.vehicles}
                  drivers={shelves.drivers}
                  onOpen={open}
                />

                <BookSafety records={jobs.length} />

                {jobs.length ? (
                  <>
                    {/* ── THE SHEET, CUT BY WHAT RAN IT ────────────────────────
                        Only the reading of the sheet is cut. The queue above it stays whole,
                        because a filter that can hide a blocked POD is a filter that loses a
                        man his money. */}
                    <SheetCut jobs={jobs} value={cut} onChange={setCut} />

                    <div className="rr-sheet-sub">
                      <span>
                        {cut === 'all'
                          ? t('the sheet')
                          : t('on {reg}', { reg: cut.split(':').slice(1).join(':') })}
                      </span>
                      <span>{reading.length}</span>
                    </div>

                    <div className="rr-dockets">
                      {reading.map((job) => (
                        <SheetDocket
                          key={job.id}
                          job={job}
                          invoice={carried.get(job.id) || null}
                          onOpen={open}
                        />
                      ))}
                    </div>
                  </>
                ) : null}
              </>
            )}
          </>
        )}

        {/* Under the loads, because every tile on it counts loads off this sheet. */}
        <HazardsPlate />
      </div>
    </div>
  );
}