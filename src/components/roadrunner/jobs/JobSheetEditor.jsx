import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import JobInvoiceLink from '@/components/roadrunner/jobs/JobInvoiceLink';
import RememberedRuns from '@/components/roadrunner/jobs/RememberedRuns';
import { book } from '@/components/roadrunner/bookStore';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import JobLamps from '@/components/roadrunner/jobs/JobLamps';
import MoneyPath from '@/components/roadrunner/jobs/MoneyPath';
import JobWriteLine from '@/components/roadrunner/jobs/JobWriteLine';
import PodCapture from '@/components/roadrunner/PodCapture';
import StandingTime from '@/components/roadrunner/jobs/StandingTime';
import BorderWallet from '@/components/roadrunner/booth/BorderWallet';
import SendJobOn from '@/components/roadrunner/jobs/SendJobOn';
import OnTheSpot from '@/components/roadrunner/jobs/OnTheSpot';
import { jobStage } from '@/components/roadrunner/jobs/jobTraffic';

// ── ONE JOB, IN SAM'S OWN ORDER ──────────────────────────────────────────────
// The fields are the columns on the page he sent, in the order he wrote them, because a sheet
// a man already knows how to read should not be rearranged to suit a screen. Two things are
// added and both are unavoidable: who the job is for (a job with nobody to invoice is not a
// job), and the day it was accepted as a real date rather than a written one.
//
// ── AND IT IS WRITTEN ON LINES NOW, NOT IN BOXES ─────────────────────────────
// Brian, 29 December: the adding-a-job form was the last thing in the book still shaped
// like a form — a label, a grey box, a label, a grey box, seven times down a page. That is
// the one screen a man meets with a phone in one hand at the back of a trailer, and it was
// the least Roadrunner thing in the product.
//
// So the page is read the way the sheet it belongs to is read. The job's number is the
// biggest thing on it, because that is the name of the work. The customer is a line, the
// run is written large across the middle, and the two facts that join the job to the yard
// — the motor and the hand — sit under it. Everything optional is still saved and still
// here: it has been put down behind one rule until it is asked for, not taken away.
const EXTRAS = [
  { key: 'via', label: 'via', hint: 'anywhere in between, or the route' },
  { key: 'special_instructions', label: 'special instructions', hint: 'what the driver has to know', area: true },
  { key: 'custom_requirements', label: 'custom requirements', hint: 'what this customer always wants', area: true },
];

export default function JobSheetEditor({ draft, onChange, onSave, onBack, onDelete, saving, notice }) {
  const { t } = useRoadrunnerLanguage();
  const stage = jobStage(draft);
  const set = (key, value) => onChange({ ...draft, [key]: value });
  const [more, setMore] = useState(false);
  // ── WHICH WAGON RAN IT ──────────────────────────────────────────────────────
  // The join that makes a five-truck book readable. Until a job names the unit that ran it, every
  // figure on the book is the whole yard's: the money, the papers, the dates. One field turns that
  // into five answers, and it is the same word a man already says in the yard — "that was on the
  // Scania". Read from the book on this phone, so it works with no signal, and left blank on a
  // one-wagon book where it means nothing.
  const [wagons, setWagons] = useState([]);
  // ── AND WHO DROVE IT, FROM THE SAME BOOK ────────────────────────────────────
  // Brian, 29 December: "you sure jobs connected to fleet". The wagon was joined to the job;
  // the man was still typed by hand, which meant two spellings for one driver and a fleet
  // page that could not tell which jobs were his. He is chosen from the drivers already on
  // the book now, and his name is copied onto the job so an old ticket still says who ran it.
  const [drivers, setDrivers] = useState([]);
  useEffect(() => {
    setWagons(book.RoadrunnerVehicle.list({ sort: 'reg' }) || []);
    setDrivers(book.RoadrunnerDriver.list({ sort: 'name' }) || []);
  }, []);

  // ── A UNIT AND A TRAILER ARE TWO THINGS, AND A LOAD HAS BOTH ────────────────
  // The fleet room has held units and trailers since it was built, and the job named
  // neither of them properly: one picker listed every vehicle on the book, so a man with
  // two motors and four trailers chose one of six and the load's other half was never
  // written down. That is the gap a border finds first — the trailer's test is the paper
  // that gets looked at — and it is the gap a multi-trailer yard finds every day, because
  // the trailer that actually went is not on the job that would tell you.
  //
  // So the wagon line asks for a unit, a second line asks for the trailer, and both are
  // read off the same book on the same phone with no signal.
  const units = wagons.filter((wagon) => (wagon.kind || 'unit') === 'unit');
  const trailers = wagons.filter((wagon) => wagon.kind === 'trailer');

  const chooseTrailer = (id) => {
    const trailer = trailers.find((item) => item.id === id);
    onChange({ ...draft, trailer_id: id || '', trailer_reg: trailer ? trailer.reg || trailer.name || '' : '' });
  };

  const chooseDriver = (id) => {
    const man = drivers.find((item) => item.id === id);
    onChange({ ...draft, driver_id: id || '', driver: man ? man.name || '' : '' });
  };

  const chooseWagon = (id) => {
    const wagon = wagons.find((item) => item.id === id);
    // The registration is copied onto the job as well as the id: a wagon renamed or taken off the
    // book in a year must not leave last month's tickets unable to say which motor they were on.
    onChange({ ...draft, vehicle_id: id || '', vehicle_reg: wagon ? wagon.reg || wagon.name || '' : '' });
  };

  return (
    <div className="rr-write">
      {/* ── THE NUMBER IS THE NAME OF THE WORK ──
          A job is spoken about by its number — "fourteen's got no POD" — so the number
          is set at the size of a title, in the machine's own hand, with the one word for
          how far along it is beside it. */}
      <div className="rr-write-head">
        <span className="rr-write-kicker">{t('job')}</span>
        <div className="rr-write-titlerow">
          <span className="rr-write-no">{draft.job_no || '—'}</span>
          <span className="rr-write-state">
            {t(stage.word)}
          </span>
        </div>
      </div>

      {notice ? <p className="rr-sheet-notice">{t(notice)}</p> : null}

      {/* ── WHAT IS WRONG WITH THIS JOB, AND THE ONE TAP THAT CLEARS IT ──
          Brian, 29 December: anomalies sorted on the spot. It sits above the money strip
          because it is the reason the money is not moving. */}
      <OnTheSpot job={draft} onChange={onChange} onSave={onSave} saving={saving} />

      {/* ── WHERE THE MONEY IS ──
          Under the number and the state, before the fields, because a man opening a job he ran
          three weeks ago wants to know one thing first: is this going to get paid, and what is
          it worth. The strip shows the working rather than just the answer. */}
      <MoneyPath job={draft} />

      {/* ── A RUN HE HAS DONE BEFORE, IN ONE TAP ──
          Only on a job that is not written down yet: a saved job is a record of what
          happened, and offering to fill it from another run is how a sheet starts
          disagreeing with itself. */}
      {draft.id ? null : <RememberedRuns draft={draft} onChange={onChange} />}

      <JobWriteLine
        label={t('who it is for')}
        hint={t('the customer on the paperwork')}
        value={draft.customer}
        onChange={(value) => set('customer', value)}
        big
      />

      {/* ── THE RUN, WRITTEN LARGE ──
          From and to are the biggest thing a man writes, because they are the job. The
          arrow between them is the one mark on the page that is drawn rather than typed. */}
      <div className="rr-write-run">
        <JobWriteLine
          label={t('from')}
          hint={t('collection')}
          value={draft.from}
          onChange={(value) => set('from', value)}
          big
        />
        <span className="rr-write-arrow" aria-hidden="true">→</span>
        <JobWriteLine
          label={t('to')}
          hint={t('delivery')}
          value={draft.to}
          onChange={(value) => set('to', value)}
          big
        />
      </div>

      {/* ── AND WHAT THE FENCE WILL ASK FOR ──
          Brian, 30 December: the three numbers a booth reads, on the job they belong to, so a
          man is not unfolding a printout in the rain at a window with a queue behind him. It
          sits under the run because that is the order he meets them, and it stays one line tall
          until he has one to write in. */}
      <BorderWallet job={draft} onChange={onChange} onSave={onSave} />

      {/* ── THE TWO FACTS THAT JOIN IT TO THE YARD ──
          Kept out of "anything else" on purpose. One tap each, and they are what make the
          whole book readable per motor and per man. On a book with nothing in the fleet
          yet, the line says where a wagon is added rather than showing an empty picker. */}
      <div className="rr-write-pair">
        <div>
          <JobWriteLine
            label={t('which wagon ran it')}
            options={units.map((wagon) => ({
              value: wagon.id,
              label: wagon.reg || wagon.name || t('a wagon with no reg'),
            }))}
            emptyLabel={t('not said')}
            value={draft.vehicle_id}
            onChange={chooseWagon}
          />
          {units.length === 0 ? (
            <span className="rr-write-help">
              <Link to="/roadrunner/trucks">{t('add a wagon in wagons')}</Link>
            </span>
          ) : null}
        </div>
        <div>
          <JobWriteLine
            label={t('who is driving it')}
            options={drivers.map((man) => ({
              value: man.id,
              label: man.name || t('a driver with no name'),
            }))}
            emptyLabel={draft.driver && !draft.driver_id ? draft.driver : t('not said — it is only me')}
            value={draft.driver_id}
            onChange={chooseDriver}
          />
          {drivers.length === 0 ? (
            <span className="rr-write-help">
              <Link to="/roadrunner/trucks">{t('add a driver in wagons')}</Link>
            </span>
          ) : null}
        </div>
      </div>

      {/* ── AND WHAT IT WAS PULLING ──
          Only on a book that has trailers on it, so a one-motor book gains no line it will
          never use. The trailer is not a second wagon: it is the other half of the load, it
          carries its own test and its own date, and a job that does not name it cannot tell
          you which work a trailer coming off the road would have caught. */}
      {trailers.length > 0 ? (
        <div style={{ marginTop: 10 }}>
          <JobWriteLine
            label={t('which trailer was on the back')}
            options={trailers.map((trailer) => ({
              value: trailer.id,
              label: trailer.reg || trailer.name || t('a trailer with no number'),
            }))}
            emptyLabel={t('not said')}
            value={draft.trailer_id}
            onChange={chooseTrailer}
          />
        </div>
      ) : null}

      {/* ── THE REST WAITS UNTIL IT IS ASKED FOR ──
          Brian, 20 December: a long form frightens a driver, and he is right. The three a
          job cannot exist without are on the sheet — who it is for, where it comes from,
          where it goes. Everything else is still saved and still there. */}
      <button type="button" className="rr-write-more" onClick={() => setMore(!more)}>
        <span>{more ? t('the rest') : t('anything else — via, instructions, the date')}</span>
        <span aria-hidden="true">{more ? '−' : '+'}</span>
      </button>

      {more ? (
        <>
          <JobWriteLine
            label={t('date accepted')}
            type="date"
            value={draft.date_accepted}
            onChange={(value) => set('date_accepted', value)}
          />
          {EXTRAS.map((item) => (
            <JobWriteLine
              key={item.key}
              label={t(item.label)}
              hint={t(item.hint)}
              value={draft[item.key]}
              onChange={(value) => set(item.key, value)}
              area={item.area}
            />
          ))}
        </>
      ) : null}

      {/* ── THE THREE TICKS, AS TICKS ──
          The same three columns he draws by hand. Tapping one is the whole of the update, so
          the sheet is kept current from the back of a trailer rather than at a desk. */}
      <div className="rr-write-block">
        <span className="rr-write-label">{t('how far along')}</span>
        <JobLamps job={draft} onToggle={(key, value) => set(key, value)} />
        <div id="rr-ticket">
          <JobInvoiceLink job={draft} />
        </div>
      </div>

      {/* ── AND WHAT IT COST HIM TO STAND THERE ──
          Brian, 30 December: the money a driver loses is not lost on the road, it is lost
          standing still — on a bay nobody opens, or held at a border with the fridge running.
          It goes here, under the ticks, because it is the same kind of fact: something that
          happened on this job, written where the job is. Two taps, and it is kept the moment
          it is pressed. */}
      <StandingTime job={draft} onChange={onChange} onSave={onSave} />

      {/* ── THE POD, PHOTOGRAPHED WHERE IT IS SIGNED ──
          James's fourth note. One picture at the back of the trailer, kept on the phone, and
          the job's lamp ticks itself because the POD arriving is the tick. Nothing is sent
          anywhere — see podStore.js for what that costs and why it is still the right way
          round for a man's own paperwork. */}
      {/* The scroll target for "photograph it": the fault line at the top of the sheet
          lands a man on the shutter rather than telling him to go and find it. */}
      <div id="rr-pod" aria-hidden="true" />
      <PodCapture
        jobId={draft.id}
        job={draft}
        pod={draft.pod}
        onCaptured={async (pod) => {
          const next = { ...draft, pod, pod_returned: true };
          onChange(next);
          if (!await onSave(next)) throw new Error('The picture is kept, but the job did not save. Save the job again.');
        }}
        onSigned={(name) => set('pod_signed_by', name)}
        onChange={onChange}
        onSave={onSave}
        onCleared={async () => {
          // ── A PAPER TAKEN OFF IS STILL A FACT ────────────────────────────────
          // This used to wipe the pod and the tick and leave nothing behind, so a job that had
          // been proved and then cleared looked exactly like a job that was never proved at all.
          // On a paper trail those are two different days, and the second one is the one a
          // customer asks about. So the removal is written down: when, and what it was called.
          const next = {
            ...draft,
            pod: null,
            pod_returned: false,
            pod_cleared: { at: new Date().toISOString(), name: draft.pod?.name || 'POD' },
          };
          onChange(next);
          if (!await onSave(next)) throw new Error('The picture was removed, but the job did not save. Save the job again.');
        }}
      />
      {/* The picture is worth nothing until the office has it, so the way to hand it over
          sits directly underneath it rather than in a menu three taps away. */}
      <SendJobOn job={draft} />

      {/* ── THE SAME BAND THAT OPENS THE SHEET ──
          The way in and the way on are one object, so there is never a question of which
          shape on the page is the one that writes the job down. */}
      <div className="rr-write-actions">
        <button type="button" className="rr-write-save" onClick={() => onSave()} disabled={saving}>
          <span>{saving ? t('saving…') : t('save the job')}</span>
          <span aria-hidden="true">→</span>
        </button>
        <button type="button" className="rr-write-quiet" onClick={onBack}>
          {t('back to the sheet')}
        </button>
        {draft.id ? (
          <button type="button" className="rr-write-remove" onClick={onDelete}>
            {t('take it off the sheet')}
          </button>
        ) : null}
      </div>
    </div>
  );
}