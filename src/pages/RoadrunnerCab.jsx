import React, { useEffect, useState } from 'react';
import { book, subscribeToBook } from '@/components/roadrunner/bookStore';
import { readJoin } from '@/components/roadrunner/yard/yardJoin';
import { BORDER_CODES, codeOf } from '@/components/roadrunner/booth/borderCodes';
import BorderPass from '@/components/roadrunner/booth/BorderPass';
import { openWait, minutesOf, waitWords, clockOf } from '@/components/roadrunner/jobs/standing';
import { myJobs, runOnTheRoad, nextToDo, tickPatch, agoWords } from '@/components/roadrunner/cab/cabRun';
import { scoreOf, answerFor, isQuestion } from '@/components/roadrunner/cab/cabScore';
import SendPodToYard from '@/components/roadrunner/yard/SendPodToYard';
import { speak } from '@/components/roadrunner/cab/say';
import CabScore from '@/components/roadrunner/cab/CabScore';
import { groundOf, GROUND_KEY } from '@/components/roadrunner/cab/cabGround';
import CabStrip from '@/components/roadrunner/cab/CabStrip';
import CabTicks from '@/components/roadrunner/cab/CabTicks';
import CabDoors from '@/components/roadrunner/cab/CabDoors';
import CabSheet from '@/components/roadrunner/cab/CabSheet';
import BoothGlare from '@/components/roadrunner/cab/BoothGlare';
import SayToCab from '@/components/roadrunner/cab/SayToCab';
import RunTruth from '@/components/roadrunner/cab/RunTruth';
import NeedsYou from '@/components/roadrunner/needs/NeedsYou';
import MarkChooser from '@/components/roadrunner/marks/MarkChooser';
import { markOf } from '@/components/roadrunner/marks/markSet';
import PodCapture from '@/components/roadrunner/PodCapture';
import VoiceNotes from '@/components/roadrunner/VoiceNotes';
import CabStartRun from '@/components/roadrunner/cab/CabStartRun';
import CabTrailer from '@/components/roadrunner/cab/CabTrailer';
import CabWalkaround from '@/components/roadrunner/cab/CabWalkaround';
import { GateMark } from '@/components/roadrunner/RoadrunnerMarks';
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

// ── THE LIGHT IS READ FROM THE SAME PLACES THE BOOK READS IT ─────────────────
// A job's paper light is jobStage() and nothing else; the wagon's date light is the same rule
// the wagons page uses. Neither is re-decided here. cabScore.js joins the two, and this screen
// only says where they sit — because a second rule on a screen is a second answer to the same
// question, which is the exact fault this book exists to stop.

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
  const [pending, setPending] = useState('');
  const [booth, setBooth] = useState(null);
  const [pass, setPass] = useState(false);
  const [flash, setFlash] = useState('');
  const [sent, setSent] = useState('');
  const [sheetJobs, setSheetJobs] = useState([]);
  const [now, setNow] = useState(() => Date.now());

  // ── THE STAMP IS WRITTEN BY THE SEND, NOT BY THIS SCREEN ────────────────────
  // "sent 3h ago" was read once when the cab opened, so a man sent a POD and the strip went on
  // saying yesterday until he left the cab and came back — the one line on the screen whose whole
  // job is to tell him the office has his paper, telling him it does not.
  const readSent = () => {
    try { setSent(localStorage.getItem(SENT_KEY) || ''); }
    catch { setSent(''); }
  };

  useEffect(() => {
    const refresh = () => {
      const held = readJoin();
      const jobs = myJobs(held);
      setJoin(held);
      setSheetJobs(jobs);
      setJob((current) => jobs.find((item) => item.id === current?.id) || runOnTheRoad(jobs));
      setWagons(book.RoadrunnerVehicle.list({ sort: 'reg' }) || []);
      readSent();
    };
    refresh();
    return subscribeToBook(refresh);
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

  const save = (patch, record = job) => {
    if (!record?.id) {
      setFlash(t('write the run on the sheet first — there is nothing to keep it against yet.'));
      return null;
    }
    try {
      const next = book.RoadrunnerJob.update(record.id, patch);
      setJob(next);
      setFlash('');
      return next;
    } catch (error) {
      setFlash(error?.message || t('that did not save.'));
      return null;
    }
  };

  const openAction = (action) => {
    setFlash('');
    if (!job?.id && !['note', 'walk'].includes(action)) {
      setPending(action);
      setSheet('newjob');
    } else setSheet(action);
  };

  const toggleTick = (key) => {
    if (!job?.id) return openAction(key === 'tipped' ? 'paper' : key);
    // Tipped is the POD: the paper arriving is the tick, so it opens the shutter rather than
    // quietly setting a box nobody has a photograph behind.
    if (key === 'tipped') {
      setSheet('paper');
      return;
    }
    const wasOn = key === 'loaded' ? job?.loaded : job?.border_cleared;
    save(tickPatch(key, !wasOn));
  };

  const startWait = (kind, record = job) => {
    if (!record?.id) return openAction(`wait:${kind}`);
    if (openWait(record)) return record;
    return save({ waits: [...(record.waits || []), { kind, from: new Date().toISOString(), to: null }] }, record);
  };

  const stopWait = () => {
    const at = new Date().toISOString();
    return save({ waits: (job?.waits || []).map((wait) => (wait && wait.from && !wait.to ? { ...wait, to: at } : wait)) });
  };

  // ── THE RIGHT WORD, ON THE HOLD THAT IS ALREADY RUNNING ─────────────────────
  // The two words under the clock only appeared while it was stopped, so a man who tapped the
  // clock at a fence and then found out the queue was customs had no way to say so. The hold
  // stayed a bay hold, and the hours went to the invoice under the wrong word — a wrong line,
  // produced by the book itself, that nobody would ever have noticed.
  //
  // Switching keeps the same start time on purpose: the minutes already elapsed are true, and
  // only the word was wrong. Nothing is stopped, nothing is lost, and it is one tap.
  const setWaitKind = (kind) => {
    const held = openWait(job);
    if (!held) return startWait(kind);
    if (held.kind === kind) return job;
    return save({
      waits: (job.waits || []).map((wait) => (wait && wait.from === held.from ? { ...wait, kind } : wait)),
    });
  };

  const runCommand = (key) => {
    // ── A QUESTION IS ANSWERED, NOT OBEYED ────────────────────────────────────
    // This is the whole difference between a card of phrases and an instrument: say what's the
    // score and it tells you, out of your own book, in one breath.
    if (isQuestion(key)) return answerFor(key, score);
    if (key === 'note') { openAction('note'); return 'Voice notes opened.'; }
    if (key === 'off') {
      if (!running) return 'There is no hold clock running.';
      if (!stopWait()) throw new Error('Save failed');
      return 'Hold clock stopped.';
    }
    if (!job?.id) {
      openAction(['clock', 'border', 'customs'].includes(key) ? `wait:${key === 'clock' ? 'bay' : key}` : key === 'tipped' ? 'paper' : key);
      return 'Add a run to continue with that command.';
    }
    if (key === 'loaded' || key === 'cleared') {
      if (!save(tickPatch(key, true))) throw new Error('Save failed');
      return key === 'loaded' ? 'Loaded recorded.' : 'Border cleared recorded.';
    }
    if (key === 'tipped' || key === 'paper') { openAction('paper'); return 'POD screen opened.'; }
    if (['clock', 'border', 'customs'].includes(key)) {
      if (running) return 'A hold clock is already running. Say moving to stop it first.';
      if (!startWait(key === 'clock' ? 'bay' : key)) throw new Error('Save failed');
      return 'Hold clock started.';
    }
    return '';
  };

  // ── AND IT SAYS THE ANSWER OUT LOUD ────────────────────────────────────────
  // While parked with a hand full of paperwork, reading a line is the second-best way to be
  // told it. Every reply is spoken as well as shown, from the phone's own voice — no service,
  // no network, nothing sent anywhere — and it can be turned off in one tap.
  const command = (key) => {
    const said = runCommand(key);
    if (said) speak(said);
    return said;
  };

  const createdRun = (record) => {
    setJob(record);
    if (pending.startsWith('wait:')) startWait(pending.slice(5), record);
    else if (pending === 'loaded' || pending === 'cleared') save(tickPatch(pending, true), record);
    setSheet(['paper', 'trailer'].includes(pending) ? pending : '');
    setPending('');
  };

  const motor = job?.vehicle_reg || join?.vehicle || '';
  const trailers = wagons.filter((wagon) => wagon.kind === 'trailer');
  const wagon = wagons.find((item) => item.id === job?.vehicle_id) || null;
  // What the pass is carrying and what it is not, so the hero says which reference he has not
  // written in rather than leaving him to find out at the window.
  const missing = BORDER_CODES.filter((code) => !codeOf(job, code.key).length).map((code) => code.label);
  // The mark this run wears, if he has given it one. Nothing is chosen for him.
  const worn = markOf(job?.mark);
  // ── THE SCORE, WORKED OUT ONCE ──
  // The run's own light and the light on the motor it is pulling, joined in one reading. The
  // voice answers from this same object, so what a man is told out loud and what he sees on the
  // glass can never be two different answers.
  const score = scoreOf({ job, vehicle: wagon, now });
  // ── AND THE ONE AFTER IT ────────────────────────────────────────────────────
  // Only offered once this run's paper is in: a man mid-run does not want the next one pulling at
  // him. The list is the same one the screen already read, so this asks nothing new of the book.
  const nextRun = job?.pod_returned ? nextToDo(sheetJobs, job.id) : null;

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

        {/* ── WHAT IS ABOUT TO COST HIM SOMETHING ──────────────────────────────
            Nothing in this book used to chase anything: a licence three days from going, a POD
            still on the phone, money past its date — all of it sat in rooms he had to remember
            to walk into. This is the worst three, off the same records, on the screen he opens
            first, and silent when there is nothing to say. */}
        <NeedsYou ground={ground} />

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
              {/* ── THE LIGHT, ON THE RUN, NOT IN A CORNER ─────────────────────
                  It was one 8px dot under the job number carrying the whole of the paperwork
                  state, and Brian asked on 31 December why there was no traffic light. He was
                  right: one dot in the corner of a card is a status, not an instrument. Two
                  named lamps now, each reading a rule that already existed — the road from the
                  dates typed on this motor, the paper from jobStage. */}
              <div style={{ marginTop: 8 }}>
                <CabScore score={score} ground={ground} />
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
                {t('No run on this phone yet. Add one here to attach papers, time and trailer changes.')}
              </p>
              <button
                type="button"
                onClick={() => openAction('')}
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
                {t('add a run')}
              </button>
            </div>
          )}
        </div>

        {/* ── THE ONE AFTER THIS ONE, IN ONE TAP ────────────────────────────────
            Shown only when this run's paper is in, so nothing pulls at a man mid-run. The
            number and the two places and nothing else — the rate, the customer and the rest of
            the story are on the sheet, and a cab with a price on it is a cab arguing. */}
        {job?.pod_returned ? (
          nextRun ? (
            <button
              type="button"
              onClick={() => { setFlash(''); setJob(nextRun); }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                width: '100%',
                minHeight: 54,
                padding: '9px 12px',
                border: `1px solid ${ground.rule}`,
                background: 'transparent',
                color: ground.ink,
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <span style={{ display: 'grid', gap: 3, minWidth: 0, flex: 1 }}>
                <span style={{ ...small, color: ground.faint }}>
                  {t('next')} · {nextRun.job_no || t('no number')}
                </span>
                <span
                  style={{
                    fontFamily: condensed,
                    fontSize: 17,
                    fontWeight: 800,
                    letterSpacing: '0.01em',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {nextRun.from || '—'} → {nextRun.to || '—'}
                </span>
              </span>
              <span style={{ ...small, color: ground.accent, whiteSpace: 'nowrap' }}>{t('take it')} →</span>
            </button>
          ) : (
            <p style={{ ...small, color: ground.faint, margin: 0, lineHeight: 1.7, textTransform: 'none', letterSpacing: '0.04em' }}>
              {t('this run is papered, and nothing else on the sheet is owed.')}
            </p>
          )
        ) : null}

        {flash ? (
          <p style={{ ...small, color: ground.stop, lineHeight: 1.7, margin: 0, textTransform: 'none', letterSpacing: '0.04em' }} role="alert">
            {flash}
          </p>
        ) : null}

        {/* ── THE FOUR THINGS A THUMB DOES, IN ONE SQUARE ──
            They were three plates and a pair of buttons spread down the screen, and the two
            most physical acts — swapping a trailer, walking round a wagon — sat below all of
            it. One square, directly under the run, and the long tail goes underneath. */}
        {/* ── THE PANEL IS ALWAYS THERE, EVEN WHEN THERE IS NOTHING ON IT ────────
            Hiding it on an empty cab was the wrong answer and Brian said so within the
            minute: "it looks bare now". An instrument with its switches taken out does not
            read as calm, it reads as broken. The square stays; with no run it simply steps
            back — dim ink, faint marks — and a tap lands on the one sheet that says how to
            put a run on the road, which is a way forward rather than a telling-off. */}
        <CabDoors
          ground={ground}
          job={job}
          running={Boolean(running)}
          quiet={!job}
          wait={running ? `${waitWords(minutesOf(running, now))} · ${clockOf(running.from)}` : ''}
          onPaper={() => openAction('paper')}
          onClock={() => (running ? stopWait() : startWait('bay'))}
          onTrailer={() => openAction('trailer')}
          onWalk={() => openAction('walk')}
        />

        {/* ── WHICH KIND OF HOLD IT IS — ALWAYS ON, ALWAYS CORRECTABLE ──────────
            A hold at a fence is not a hold on a bay, and the book has to know which before it
            carries the hours to an invoice. These two words used to vanish the moment the clock
            started, which meant the one moment a man actually knows the answer — after he has
            been sitting there ten minutes — was the one moment he could not say it.

            They stay. The running one is lit, and tapping the other switches the word on the
            hold that is already going: same start time, right word, one tap, nothing lost. */}
        {job ? (
          <div style={{ display: 'flex', gap: 7 }}>
            {[
              { kind: 'border', word: t('held at a border') },
              { kind: 'customs', word: t('pulled for customs') },
            ].map((option) => {
              const lit = running?.kind === option.kind;
              return (
                <button
                  key={option.kind}
                  type="button"
                  onClick={() => setWaitKind(option.kind)}
                  style={{
                    flex: 1,
                    minHeight: 44,
                    padding: '6px 8px',
                    border: `1px solid ${lit ? ground.accent : ground.rule}`,
                    background: lit ? ground.panel : 'transparent',
                    color: lit ? ground.accent : ground.dim,
                    fontFamily: mono,
                    fontSize: 9.5,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                  }}
                >
                  {option.word}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* ── ONE MIC, NOT TWO ──
            A plate called Say a note used to sit above this one, so the screen offered two
            microphones and a man had to work out which of them heard him. The note is a line
            inside this block now, and saying "note" out loud still opens it. */}
        <SayToCab onCommand={command} onNote={() => openAction('note')} ground={ground} suspended={Boolean(sheet || booth || pass)} />

        {/* ── AND NOW THERE IS NOTHING HERE, ON PURPOSE ──────────────────────────
            This was a second door to the yard. It went up on 31 December for an honest reason —
            /roadrunner/yard was in the router with nothing in the whole product linking to it,
            so a keeper could only reach his own yard by typing the address. But the plate at the
            foot of every page carries that door, so this one made the cab the only screen in the
            book with the same room on it twice, and a room with two doors stops being a room.

            The rail above is the day's work: cab, jobs, invoices, wagons. The yard is not part of
            a day — a man joins it once, from a code the office reads out, and then it reports by
            itself. That is a foot-of-the-page thing, like the conditions, and it is on every page
            there. One room, one door. */}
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
          note={t('a clean drop or a claused one — say what you see, and the photograph goes with it. it stays on this phone until you send it.')}
          onClose={() => { setSheet(''); readSent(); }}
        >
          <PodCapture
            jobId={job?.id}
            job={job}
            pod={job?.pod}
            onChange={(next) => setJob((held) => ({ ...held, ...next }))}
            onSave={async (next) => {
              const saved = save(next || {});
              if (!saved) throw new Error(t('That did not save. Try it again.'));
              return saved;
            }}
            onSigned={(name) => save({ pod_signed_by: name })}
            onCaptured={async (pod) => {
              if (!save({ pod, pod_returned: true })) throw new Error(t('That did not save. Try it again.'));
            }}
            onCleared={async () => {
              if (!save({
                pod: null,
                pod_returned: false,
                pod_cleared: { at: new Date().toISOString(), name: job?.pod?.name || 'POD' },
              })) throw new Error(t('That did not save. Try it again.'));
            }}
          />
          {/* The paper is on the phone. This is the one press that puts it in the office, and
              it is here rather than anywhere else because it is the last thing a man does
              before he pulls away from the gate. */}
          <SendPodToYard job={job} />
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
          error={flash}
          title={t('the mark this run wears')}
          note={t('pick the mark you want beside this run. it is a sticker on your own kit and nothing more: it is not sent anywhere, and it does not change what the run is owed.')}
          onClose={() => setSheet('')}
        >
          <MarkChooser
            chosen={job?.mark || ''}
            onPick={(key) => {
              if (save({ mark: key })) setSheet('');
            }}
          />
        </CabSheet>
      ) : null}

      {sheet === 'trailer' && job ? (
        <CabSheet title={t('which trailer is on the back')} onClose={() => setSheet('')}>
          <CabTrailer trailers={trailers} job={job} onSave={save} onDone={() => setSheet('')} />
        </CabSheet>
      ) : null}

      {sheet === 'walk' ? (
        <CabSheet title={t('the walk round')} onClose={() => setSheet('')}>
          <CabWalkaround vehicles={wagons} preferredId={wagon?.id || wagons.find((item) => item.reg === motor)?.id} />
        </CabSheet>
      ) : null}

      {sheet === 'newjob' ? (
        <CabSheet title={t('add a run')} note={t('Add this run once. Then carry on with the action you chose.')} onClose={() => { setSheet(''); setPending(''); }}>
          <CabStartRun vehicles={wagons} join={join} onCreated={createdRun} />
        </CabSheet>
      ) : null}
    </div>
  );
}