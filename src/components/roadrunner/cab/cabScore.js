// ── THE SCORE ─────────────────────────────────────────────────────────────────
// Brian, 31 December: "there no coolasfuck traffic light system and nothing feels intelligent
// it feels like documentation rather than intelligence at fingertips for everything needed".
//
// He is right, and the reason is worth writing down, because the fault was not a missing
// feature. Everything the score needs was already on the phone: the dates an operator types on
// a wagon, the three ticks a driver draws, the invoice the job went out on, the clock on a bay.
// They sat in four rooms and none of them talked to each other, and the cab showed one 8px dot
// carrying the lot. A dot is a status. A score is an answer to a question, and the question a
// man actually asks is not "what state is this job in" — it is "what is going to stop me".
//
// So this file joins them into one reading, and it invents nothing. Every line comes off a
// record somebody wrote:
//
//   the road    the nearest date on THIS motor — test, insurance, O-licence, calibration,
//               whatever the operator typed. Not an interval this book decided; his own date.
//   the paper   jobStage()'s own light, read from the three ticks and the ticket.
//   the border  the GMR, ELO and MRN already written on the job — and which are not.
//   the clock   the hold that is running, in the book's own words.
//
// ── WHY TWO LAMPS AND NOT ONE ────────────────────────────────────────────────
// The obvious move is a single overall light. It would be wrong, and it would be wrong every
// single day: a run in progress always owes its POD, so the one lamp would be red from the
// moment a man is tipped until the office is paid — which is not a warning, it is the normal
// state of the world, and a light that is always red is a light nobody reads. So the two
// questions are kept apart and named: THE ROAD is what stops the wagon, THE PAPER is what the
// office is owed. A driver can act on the first. The second is the thread back to the yard.
import { BORDER_CODES, codeOf, presentCodes } from '@/components/roadrunner/booth/borderCodes';
import { jobStage } from '@/components/roadrunner/jobs/jobTraffic';
import { openWait, minutesOf, waitWords } from '@/components/roadrunner/jobs/standing';
import { nextDate } from '@/components/roadrunner/readings/wagonDates';

// The wagon lamps already decide what "soon" means — a month, amber at a fortnight. This only
// chooses the ink, so there is still one threshold in the product and it is not in this file.
const LAMP_OF = { now: 'red', soon: 'amber', clear: 'green', unset: 'off' };

// The paper, said in a sentence a man would use. The branches follow jobStage()'s own order
// rather than re-deciding anything: the light and the word still come from that one rule.
const paperSaid = (job, stage) => {
  if (!stage) return '';
  if (job?.invoice_conflict) return 'the invoice links need a look';
  if (stage.key === 'paid') return 'this run is paid, nothing owed on it';
  if (stage.key === 'invoiced') return 'the invoice is out and the money is not in';
  if (stage.key === 'pod') {
    return job?.linked_invoice_status === 'draft'
      ? 'the invoice is a draft and has not gone out'
      : 'the pod is in and the invoice is not out';
  }
  return 'the pod is still owed on this run';
};

export const scoreOf = ({ job, vehicle, now = Date.now() } = {}) => {
  // Only this motor. A trailer's test or a unit's insurance is not a fleet average: it is the
  // thing on the back of the wagon he is sitting in.
  const date = nextDate(vehicle ? [vehicle] : []);
  const road = date
    ? { lamp: LAMP_OF[date.lamp] || 'off', label: date.label, days: date.days, due: date.due_on }
    : { lamp: 'off', label: '', days: null, due: '' };

  const stage = job ? jobStage(job) : null;
  const have = presentCodes(job);
  const crossing = have.length > 0;
  const missing = crossing ? BORDER_CODES.filter((code) => !codeOf(job, code.key).length) : [];
  const wait = openWait(job);

  const roadSaid = !date
    ? 'there are no dates on this wagon yet'
    : road.days < 0
      ? `the ${road.label} ran out ${Math.abs(road.days)} days ago`
      : road.days === 0
        ? `the ${road.label} is due today`
        : `the ${road.label} is due in ${road.days} days`;

  const said = paperSaid(job, stage);

  const waitSaid = wait
    ? `you have been stood ${waitWords(minutesOf(wait, now))}`
    : 'no clock running';

  const borderSaid = crossing
    ? missing.length
      ? `${have.length} of the three references are in, and the ${missing.map((code) => code.label).join(' and the ')} ${missing.length > 1 ? 'are' : 'is'} not written in`
      : 'all three references are in: GMR, ELO and MRN'
    : 'no crossing references on this run';

  // The one thing to do next, worst first. It never advises — it names the thing that is
  // already outstanding and leaves the judgement where it belongs.
  const next = !job
    ? 'nothing on the road yet — add a run and i can tell you the score'
    : road.lamp === 'red'
      ? `the wagon first: ${roadSaid}`
      : !job.pod_returned
        ? 'the pod — that is the only thing left on this run'
        : !job.invoice_paid
          ? 'the invoice — the pod is in and the money is not'
          : 'nothing. this run is paid and the wagon has time on it';

  return {
    road,
    paper: { lamp: stage?.lamp || 'off', word: stage?.word || '' },
    stage,
    crossing,
    have,
    missing,
    wait,
    roadSaid,
    paperSaid: said,
    waitSaid,
    borderSaid,
    next,
    blocking: [roadSaid, said].filter(Boolean).join('. '),
    said: `${[roadSaid, said].filter(Boolean).join('. ')}.`,
  };
};

// ── WHAT CAN BE ASKED, AND WHAT COMES BACK ───────────────────────────────────
// One list, so the cab and the ear cannot drift apart: a key here is a question, and a key
// anywhere else in the voice file is a thing done with the hands.
const ANSWERS = ['score', 'next', 'blocking', 'due', 'refs', 'money', 'howlong', 'help'];

export const isQuestion = (key) => ANSWERS.includes(key);

export const answerFor = (key, score) => {
  if (!score) return '';
  if (key === 'score') return score.said;
  if (key === 'next') return score.next;
  if (key === 'blocking') return score.blocking;
  if (key === 'due') return score.roadSaid;
  if (key === 'refs') return score.borderSaid;
  if (key === 'money') return score.paperSaid;
  if (key === 'howlong') return score.waitSaid;
  if (key === 'help') {
    return "ask me the score, what's next, what's blocking, what's due, the border, the money, or how long you've been stood.";
  }
  return '';
};