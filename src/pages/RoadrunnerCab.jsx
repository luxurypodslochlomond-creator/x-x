import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { book } from '@/components/roadrunner/bookStore';
import { readJoin } from '@/components/roadrunner/yard/yardJoin';
import { BORDER_CODES, codeOf } from '@/components/roadrunner/booth/borderCodes';
import BorderPass from '@/components/roadrunner/booth/BorderPass';
import { openWait, minutesOf, waitWords, clockOf } from '@/components/roadrunner/jobs/standing';
import { myJobs, runOnTheRoad, tickPatch, agoWords } from '@/components/roadrunner/cab/cabRun';
import { jobStage } from '@/components/roadrunner/jobs/jobTraffic';
import { groundOf, GROUND_KEY } from '@/components/roadrunner/cab/cabGround';
import CabStrip from '@/components/roadrunner/cab/CabStrip';
import CabTicks from '@/components/roadrunner/cab/CabTicks';
import CabAction from '@/components/roadrunner/cab/CabAction';
import CabSheet from '@/components/roadrunner/cab/CabSheet';
import BoothGlare from '@/components/roadrunner/cab/BoothGlare';
import SayToCab from '@/components/roadrunner/cab/SayToCab';
import RunTruth from '@/components/roadrunner/cab/RunTruth';
import MarkChooser from '@/components/roadrunner/marks/MarkChooser';
import { markOf } from '@/components/roadrunner/marks/markSet';
import PodCapture from '@/components/roadrunner/PodCapture';
import VoiceNotes from '@/components/roadrunner/VoiceNotes';
import ShiftCheck from '@/components/roadrunner/trucks/ShiftCheck';
import { CameraMark, MicMark, ClockMark, TrailerMark, UnitMark, GateMark, BookMark } from '@/components/roadrunner/RoadrunnerMarks';
import { mono, condensed } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE CAB ──────────────────────────────────────────────────────────────────
// The screen a man is actually holding when he is working, and the first of the three views the
// product is meant to have: what the driver sees on the road, the yard's board behind it, and the
// book underneath them both. This is not a dashboard and it is deliberately not the book: the
// book is where money is argued about, and a man with a queue behind him does not need to see a
// rate on the way to a barrier.
//
// Everything on it is either a thing he must do at this minute or a fact he must be able to say
// out loud at a window: which motor, which yard, which run, which reference, how far along, and
// how long he has been standing still. Nothing is a figure about the business, nothing is a
// summary, and nothing is here because a product page usually has one.
const SENT_KEY = 'roadrunner:yard:sent';

const small = { fontFamily: mono, fontSize: 9.5, letterSpacing: '0.12em', textTransform: 'uppercase' };

// ── THE LAMP IS READ FROM THE SAME PLACE THE BOOK READS IT ────────────────────
// A job's light is worked out by jobStage() and by nothing else, so the cab, the sheet, the
// book and the rail can never disagree about whether a run is owed a POD, an invoice or the
// money. This screen does not have its own opinion about that, and it must not grow one: a
// second rule here would be a second answer to the same question, which is exactly the fault
// this book exists to stop. Only the inks are chosen locally, because a lamp has to carry on
// cream as well as on ink.
const LAMP_INK = {
  red: 'rgb(var(--rr-trace-red))',
  amber: 'rgb(var(--rr-trace-amber))',
  green: 'rgb(var(--rr-trace-green))',
  off: 'rgb(var(--rr-ui-rule))',
};

export default function RoadrunnerCab() {
  const { t } = useRoadrunnerLanguage();
  const [mode, setMode] = useState(() => {
    try {
      return localStorage.getItem(GROUND_KEY) || 'cab';
    } catch {
      return 'cab';
    }
  });
  const ground = groundOf(mode);

  const [join, setJoin] = useState(null);
  const [job, setJob] = useState(null);
  const [wagons, setWagons] = useState([]);
  const [sheet, setSheet] = useState('');
  const [booth, setBooth] = useState(null);
  const [pass, setPass] = useState(false);
  const [flash, setFlash] = useState('');
  const [sent, setSent] = useState('');
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const held = readJoin();
    setJoin(held);
    setJob(runOnTheRoad(myJobs(held)));
    setWagons(book.RoadrunnerVehicle.list({ sort: 'reg' }) || []);
    try {
      setSent(localStorage.getItem(SENT_KEY) || '');
    } catch {
      setSent('');
    }
  }, []);

  // A clock on a page nobody is waiting on is a battery spent for nothing, so it only ticks
  // while a wait is open.
  const running = openWait(job);
  const startedAt = running?.from;
  useEffect(() => {
    if (!startedAt) return undefined;
    const tick = setInterval(() => setNow(Date.now()), 15000);
    return () => clearInterval(tick);
  }, [startedAt]);

  const turn = () => {
    const next = mode === 'cab' ? 'paper' : 'cab';
    setMode(next);
    try {
      localStorage.setItem(GROUND_KEY, next);
    } catch {
      /* The ground still changes for this session. */
    }
  };

  const save = (patch) => {
    if (!job?.id) {
      setFlash(t('write the run on the sheet first — there is nothing to keep it against yet.'));
      return null;
    }
    try {
      const next = book.RoadrunnerJob.update(job.id, patch);
      setJob(next);
      setFlash('');
      return next;
    } catch (error) {
      setFlash(error?.message || t('that did not save.'));
      return null;
    }
  };

  const toggleTick = (key) => {
    // Tipped is the POD: the paper arriving is the tick, so it opens the shutter rather than
    // quietly setting a box nobody has a photograph behind.
    if (key === 'tipped') {
      setSheet('paper');
      return;
    }
    const wasOn = key === 'loaded' ? job?.loaded : job?.border_cleared;
    save(tickPatch(key, !wasOn));
  };

  const startWait = (kind) =>
    save({ waits: [...(job?.waits || []), { kind, from: new Date().toISOString(), to: null }] });

  const stopWait = () => {
    const at = new Date().toISOString();
    save({ waits: (job?.waits || []).map((wait) => (wait && wait.from && !wait.to ? { ...wait, to: at } : wait)) });
  };

  const command = (key) => {
    if (key === 'loaded' || key === 'cleared') return toggleTick(key);
    if (key === 'tipped' || key === 'paper') return setSheet('paper');
    if (key === 'note') return setSheet('note');
    if (key === 'clock') return running ? stopWait() : startWait('bay');
    // ── A HOLD IS NOT ALWAYS A BAY ──
    // "Held" out loud used to land in the bay clock, which recorded a border wait as a wait on
    // a bay — the same hours, a different fact, and one the office would later have to guess at.
    // The two waits that are not the driver's fault are now said as themselves.
    if (key === 'border') return running ? stopWait() : startWait('border');
    if (key === 'customs') return running ? stopWait() : startWait('customs');
    if (key === 'off') return running ? stopWait() : undefined;
    return undefined;
  };

  const motor = job?.vehicle_reg || join?.vehicle || '';
  const trailers = wagons.filter((wagon) => wagon.kind === 'trailer');
  const wagon = wagons.find((item) => item.id === job?.vehicle_id) || null;
  // What the pass is carrying and what it is not, so the hero says which reference he has not
  // written in rather than leaving him to find out at the window.
  const missing = BORDER_CODES.filter((code) => !codeOf(job, code.key).length).map((code) => code.label);
  // The mark this run wears, if he has given it one. Nothing is chosen for him.
  const worn = markOf(job?.mark);

  return (
    <div style={{ background: ground.bg, color: ground.ink, minHeight: '100%' }}>
      <CabStrip
        motor={motor}
        code={join?.code || ''}
        sent={sent ? `sent ${agoWords(sent)}` : ''}
        mode={mode}
        onMode={turn}
        ground={ground}
      />

      <div style={{ padding: '12px 12px calc(30px + env(safe-area-inset-bottom))', display: 'grid', gap: 12 }}>
        {/* ── WHERE HE STANDS, IN ONE SENTENCE, BEFORE ANYTHING ELSE ── */}
        <RunTruth job={job} ground={ground} />

        {/* ── THE RUN THAT IS ON THE ROAD ── */}
        <div style={{ border: `1px solid ${ground.rule}`, background: ground.panel, padding: '12px 13px' }}>
          {job ? (
            <>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
                  {/* ── THE MARK THIS RUN WEARS ────────────────────────────────────
                      His own, not mine: a dashed square until he has chosen one, and the
                      chosen mark cut in the book's amber after that. It sits beside the job
                      number because that is the line he reads first, and a mark nobody has
                      chosen says so rather than filling the space with a default. */}
                  <button
                    type="button"
                    onClick={() => setSheet('mark')}
                    aria-label={t('the mark this run wears')}
                    style={{
                      display: 'grid',
                      placeItems: 'center',
                      width: 36,
                      height: 36,
                      flex: '0 0 auto',
                      padding: 0,
                      border: `1px ${worn ? 'solid' : 'dashed'} ${worn ? ground.accent : ground.rule}`,
                      background: 'transparent',
                      color: ground.ink,
                      cursor: 'pointer',
                    }}
                  >
                    {worn ? (
                      <worn.Mark size={21} tone={ground.accent} />
                    ) : (
                      <span style={{ fontFamily: mono, fontSize: 15, lineHeight: 1, color: ground.faint }}>+</span>
                    )}
                  </button>
                  <span style={{ fontFamily: mono, fontSize: 11, letterSpacing: '0.14em', color: ground.accent, fontWeight: 700 }}>
                    {job.job_no || t('no number')}
                  </span>
                </span>
                {job.date ? <span style={{ ...small, color: ground.faint }}>{job.date}</span> : null}
              </div>
              {/* How far along the run is, in the book's own words rather than this screen's. */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 6 }}>
                <span
                  aria-hidden="true"
                  style={{ width: 8, height: 8, borderRadius: 9, background: LAMP_INK[jobStage(job).lamp] }}
                />
                <span style={{ ...small, color: ground.dim, textTransform: 'none', letterSpacing: '0.04em' }}>
                  {t(jobStage(job).word)}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 8,
                  flexWrap: 'wrap',
                  margin: '7px 0 12px',
                  fontFamily: condensed,
                  fontSize: 25,
                  fontWeight: 800,
                  letterSpacing: '0.01em',
                  lineHeight: 1.1,
                }}
              >
                <span>{job.from || '—'}</span>
                <span style={{ color: ground.accent }} aria-hidden="true">
                  →
                </span>
                <span>{job.to || '—'}</span>
              </div>
              <CabTicks job={job} onTick={toggleTick} ground={ground} />

              {/* ── THE ONE THING A THUMB DOES AT A BARRIER ────────────────────────
                  The three references used to be three separate buttons above the run, which is
                  three taps in a queue and a man scrolling to find the right one. The pass is one
                  tap and shows every number the window asks for at once, plus the two plates the
                  man on the gate is checking his own screen against. The sub-line says what is
                  missing, because that is the thing worth knowing before he joins the lane. */}
              <button
                type="button"
                onClick={() => setPass(true)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  width: '100%',
                  minHeight: 64,
                  marginTop: 10,
                  padding: '10px 13px',
                  border: `1px solid ${ground.accent}`,
                  background: ground.accent,
                  color: ground.key === 'cab' ? '#100E17' : '#FFFDF8',
                  textAlign: 'left',
                  cursor: 'pointer',
                }}
              >
                <span style={{ display: 'grid', gap: 3, minWidth: 0 }}>
                  <span
                    style={{
                      fontFamily: condensed,
                      fontSize: 21,
                      fontWeight: 800,
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
                      lineHeight: 1,
                    }}
                  >
                    {t('open border pack')}
                  </span>
                  <span style={{ ...small, letterSpacing: '0.1em', opacity: 0.85 }}>
                    {missing.length ? `${t('missing')} ${missing.join(' · ')}` : 'GMR · ELO · MRN'}
                  </span>
                </span>
                <GateMark size={26} tone="currentColor" />
              </button>
            </>
          ) : (
            <div style={{ display: 'grid', gap: 8 }}>
              <span style={{ fontFamily: condensed, fontSize: 21, fontWeight: 800, textTransform: 'uppercase' }}>
                {t('nothing on the road yet')}
              </span>
              <p style={{ ...small, color: ground.dim, lineHeight: 1.7, margin: 0, textTransform: 'none', letterSpacing: '0.04em' }}>
                {t('the cab reads the run that is still owed something. write one on the sheet and it lands here.')}
              </p>
              <Link
                to="/roadrunner/jobs"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: 50,
                  border: `1px solid ${ground.accent}`,
                  color: ground.accent,
                  fontFamily: condensed,
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                }}
              >
                {t('open the sheet')}
              </Link>
            </div>
          )}
        </div>

        {flash ? (
          <p style={{ ...small, color: ground.stop, lineHeight: 1.7, margin: 0, textTransform: 'none', letterSpacing: '0.04em' }} role="alert">
            {flash}
          </p>
        ) : null}

        {/* ── THE THREE THINGS A THUMB DOES ── */}
        <div style={{ display: 'grid', gap: 8 }}>
          <CabAction
            Mark={CameraMark}
            label={t('snap a paper')}
            detail={t('cmr · customs sheet · signed pod')}
            onPress={() => setSheet(job?.id ? 'paper' : 'nojob')}
            ground={ground}
            quiet={!job}
          />
          <CabAction
            Mark={MicMark}
            label={t('say a note')}
            detail={t('kept on this phone')}
            onPress={() => setSheet('note')}
            ground={ground}
            quiet={!job}
          />
          <CabAction
            Mark={ClockMark}
            label={running ? t('off the clock') : t('bay / hold clock')}
            detail={
              running
                ? `${waitWords(minutesOf(running, now))} · ${t('since')} ${clockOf(running.from)}`
                : t('one tap when they keep you waiting')
            }
            onPress={() => (running ? stopWait() : startWait('bay'))}
            ground={ground}
            quiet={!job}
            tone={running ? ground.accent : undefined}
          />
          {!running ? (
            <div style={{ display: 'flex', gap: 7 }}>
              {[
                { kind: 'border', word: t('held at a border') },
                { kind: 'customs', word: t('pulled for customs') },
              ].map((option) => (
                <button
                  key={option.kind}
                  type="button"
                  onClick={() => startWait(option.kind)}
                  style={{
                    flex: 1,
                    minHeight: 44,
                    padding: '6px 8px',
                    border: `1px solid ${ground.rule}`,
                    background: 'transparent',
                    color: ground.dim,
                    fontFamily: mono,
                    fontSize: 9.5,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                  }}
                >
                  {option.word}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* ── HANDS FREE, FOR WHEN BOTH HANDS ARE BUSY ── */}
        <SayToCab onCommand={command} ground={ground} />

        {/* ── THE TWO QUICK TAPS ── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <button
            type="button"
            onClick={() => setSheet('trailer')}
            style={{
              display: 'grid',
              justifyItems: 'center',
              gap: 6,
              minHeight: 74,
              padding: '10px 6px',
              border: `1px solid ${ground.rule}`,
              background: 'transparent',
              color: ground.ink,
              cursor: 'pointer',
            }}
          >
            <TrailerMark size={24} tone={ground.accent} />
            <span style={{ ...small, color: ground.dim, lineHeight: 1.3, textAlign: 'center' }}>
              {job?.trailer_reg ? `trailer ${job.trailer_reg}` : t('swap trailer')}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setSheet('walk')}
            style={{
              display: 'grid',
              justifyItems: 'center',
              gap: 6,
              minHeight: 74,
              padding: '10px 6px',
              border: `1px solid ${ground.rule}`,
              background: 'transparent',
              color: ground.ink,
              cursor: 'pointer',
            }}
          >
            <UnitMark size={24} tone={ground.accent} />
            <span style={{ ...small, color: ground.dim, lineHeight: 1.3, textAlign: 'center' }}>
              {t('walkaround')}
            </span>
          </button>
        </div>

        {/* ── THE OTHER TWO VIEWS, AND THE SHEET ── */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', paddingTop: 2 }}>
          {[
            { to: '/roadrunner/yard', label: t('the yard'), Mark: GateMark },
            { to: '/roadrunner/book', label: t('the book'), Mark: BookMark },
            { to: '/roadrunner/jobs', label: t('the sheet'), Mark: UnitMark },
          ].map((door) => (
            <Link
              key={door.to}
              to={door.to}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                minHeight: 42,
                padding: '0 11px',
                border: `1px solid ${ground.rule}`,
                color: ground.dim,
                fontFamily: mono,
                fontSize: 9.5,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                textDecoration: 'none',
              }}
            >
              {door.label}
            </Link>
          ))}
        </div>
      </div>

      {/* ── THE PASS, AND THE SQUARE BEHIND ANY NUMBER ON IT ──
          The pass stays open underneath, so a man who taps the GMR for its square and then
          closes it is back on the pass rather than back in the cab with the window waiting. */}
      {pass ? (
        <BorderPass job={job} onCode={(code) => setBooth(code)} onClose={() => setPass(false)} />
      ) : null}

      {/* ── THE REFERENCE, AT THE SIZE OF THE WINDOW ── */}
      {booth ? (
        <BoothGlare
          label={booth.label}
          value={codeOf(job, booth.key)}
          onChange={(next) => save({ [booth.key]: next })}
          onClose={() => setBooth(null)}
        />
      ) : null}

      {sheet === 'paper' ? (
        <CabSheet
          title={t('a paper for this run')}
          note={t('kept on this phone. a clean drop or a claused one — say what you see, and the photograph goes with it.')}
          onClose={() => setSheet('')}
        >
          <PodCapture
            jobId={job?.id}
            job={job}
            pod={job?.pod}
            onChange={(next) => setJob((held) => ({ ...held, ...next }))}
            onSave={async (next) => save(next || {})}
            onSigned={(name) => save({ pod_signed_by: name })}
            onCaptured={async (pod) => {
              save({ pod, pod_returned: true });
            }}
            onCleared={async () => {
              save({
                pod: null,
                pod_returned: false,
                pod_cleared: { at: new Date().toISOString(), name: job?.pod?.name || 'POD' },
              });
            }}
          />
        </CabSheet>
      ) : null}

      {sheet === 'note' ? (
        <CabSheet
          title={t('say a note')}
          note={t('no title, no account, nothing sent: it is your voice, kept on this phone with the time on it.')}
          onClose={() => setSheet('')}
        >
          <VoiceNotes about={job?.job_no || ''} />
        </CabSheet>
      ) : null}

      {sheet === 'mark' ? (
        <CabSheet
          title={t('the mark this run wears')}
          note={t('pick the mark you want beside this run. it is a sticker on your own kit and nothing more: it is not sent anywhere, and it does not change what the run is owed.')}
          onClose={() => setSheet('')}
        >
          <MarkChooser
            chosen={job?.mark || ''}
            onPick={(key) => {
              save({ mark: key });
              setSheet('');
            }}
          />
        </CabSheet>
      ) : null}

      {sheet === 'trailer' ? (
        <CabSheet
          title={t('which trailer is on the back')}
          note={t('a trailer swapped mid-run is the one thing a border asks about and a yard forgets.')}
          onClose={() => setSheet('')}
        >
          {trailers.length ? (
            <div style={{ display: 'grid', gap: 7 }}>
              {trailers.map((trailer) => {
                const on = job?.trailer_id === trailer.id;
                return (
                  <button
                    key={trailer.id}
                    type="button"
                    onClick={() => {
                      save({ trailer_id: trailer.id, trailer_reg: trailer.reg || trailer.name || '' });
                      setSheet('');
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                      minHeight: 52,
                      padding: '8px 12px',
                      border: `1px solid ${on ? 'rgb(var(--rr-ui-accent))' : 'rgb(var(--rr-ui-rule))'}`,
                      background: 'transparent',
                      color: 'rgb(var(--rr-ui-ink))',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <span style={{ fontFamily: mono, fontSize: 15, letterSpacing: '0.08em' }}>
                      {trailer.reg || trailer.name || '—'}
                    </span>
                    {on ? <span style={{ ...small, color: 'rgb(var(--rr-ui-label))' }}>{t('on it now')}</span> : null}
                  </button>
                );
              })}
            </div>
          ) : (
            <p style={{ ...small, color: 'rgb(var(--rr-ui-ink) / .7)', textTransform: 'none', letterSpacing: '0.04em', lineHeight: 1.7, margin: 0 }}>
              {t('no trailers on this book yet.')}{' '}
              <Link to="/roadrunner/trucks" style={{ color: 'rgb(var(--rr-ui-accent))' }}>
                {t('add one to the wagons')}
              </Link>
            </p>
          )}
        </CabSheet>
      ) : null}

      {sheet === 'walk' ? (
        <CabSheet
          title={t('the walk round')}
          note={t('nine things, and you only tap what is wrong. it is a note that a named hand looked, not a decision that the wagon is fit to go.')}
          onClose={() => setSheet('')}
        >
          {wagon ? (
            <ShiftCheck
              vehicle={wagon}
              onStamp={(next) => {
                try {
                  book.RoadrunnerVehicle.update(wagon.id, { checks: next.checks, defects: next.defects });
                  setWagons(book.RoadrunnerVehicle.list({ sort: 'reg' }) || []);
                } catch (error) {
                  setFlash(error?.message || t('that did not save.'));
                }
              }}
            />
          ) : (
            <p style={{ ...small, color: 'rgb(var(--rr-ui-ink) / .7)', textTransform: 'none', letterSpacing: '0.04em', lineHeight: 1.7, margin: 0 }}>
              {t('this run has no wagon named on it, so there is nothing to walk round yet.')}{' '}
              <Link to="/roadrunner/jobs" style={{ color: 'rgb(var(--rr-ui-accent))' }}>
                {t('name the wagon on the job')}
              </Link>
            </p>
          )}
        </CabSheet>
      ) : null}

      {sheet === 'nojob' ? (
        <CabSheet
          title={t('no run to put it against')}
          note={t('a paper with no job on it is a photograph of a page nobody can find again. write the run first, then snap it.')}
          onClose={() => setSheet('')}
        >
          <Link
            to="/roadrunner/jobs"
            onClick={() => setSheet('')}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: 54,
              border: '1px solid rgb(var(--rr-ui-accent))',
              color: 'rgb(var(--rr-ui-accent))',
              fontFamily: condensed,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              textDecoration: 'none',
            }}
          >
            {t('open the sheet')}
          </Link>
        </CabSheet>
      ) : null}
    </div>
  );
}