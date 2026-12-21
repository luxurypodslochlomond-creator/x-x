// ── THE PAGE THAT CAME IN ON THE 15TH ─────────────────────────────────────────
// A man who has run wagons for years wrote one page by hand and sent it. Across the top he
// drew the sheet he keeps: JOB Nº · DATE ACCEPTED · FROM · TO · VIA · SPECIAL INSTRUCTIONS ·
// CUSTOM REQUIREMENTS · POD RETURNED · INVOICE SENT · INVOICE PAID. Under it, five notes.
//
// This file is those five notes, in his order, in his words, with what the book actually does
// about each one today. Nothing here is a promise and nothing is dressed up: where the book
// has not done a thing it says so, because a man with that many moons can smell a sales page
// through a closed door and would be right to stop trusting the rest of it.
//
// The order is kept as he wrote it. The order the book builds them in is not the same, and the
// page says why: he wrote them in the order they annoyed him, and the book is building them in
// the order they cost him money.

export const SHEET_COLUMNS = [
  'job nº',
  'date accepted',
  'from',
  'to',
  'via',
  'special instructions',
  'custom requirements',
  'pod returned',
  'invoice sent',
  'invoice paid',
];

// The three he already ticks on paper. The book lights them rather than inventing new states,
// because a lamp that disagrees with the sheet is worse than no lamp at all.
export const SHEET_TICKS = ['pod returned', 'invoice sent', 'invoice paid'];

export const SAM_NOTES = [
  {
    n: 1,
    his: 'Allocate automatic job number',
    lamp: 'green',
    state: 'in the book',
    today:
      'A job takes its own number the moment it is written: J-2026-0001. It is the highest number on the sheet plus one, so a job taken off never hands its number to the next one, and the year is inside it because that is how a haulier files and how a number is read out over a phone.',
    next: null,
  },
  {
    n: 2,
    his: 'Traffic light system on job to show progress',
    lamp: 'green',
    state: 'in the book',
    today:
      'Three lamps, lit from the three ticks he already draws: POD returned, invoice sent, invoice paid. Red means the paper is still owed, amber means it has moved, green means the money is in. The lamp is a reading of the sheet and not a fourth fact about it, so the two can never disagree.',
    next: null,
  },
  {
    n: 3,
    his: "Sorting to link P.O.D's to jobs automatically",
    lamp: 'amber',
    state: 'half in',
    today:
      'On the driver’s own phone this is done: he takes the photograph at the back of the trailer, the job ticks itself, and the paper is filed against that job with no typing at all.',
    next:
      'What is not done is the last foot of it — that paper does not reach the desk. So the office still rings to ask whether a POD exists. One tap to send it up when there is signal, and this note is closed.',
  },
  {
    n: 4,
    his: 'Look at best option to use for drivers to upload P.O.D documents',
    lamp: 'amber',
    state: 'a decision, not a build',
    today:
      'The answer, and it is a choice rather than a feature: the camera on the phone he already has, the picture kept on that phone, and sent up only when there is signal. No portal. No login. Nothing to install.',
    next:
      'Because a man at a gate with a clipboard in one hand will not log into anything, and a system that needs him to is a system the office fills in for him — which is how the paper gets lost in the first place.',
  },
  {
    n: 5,
    his: 'Look at integration of other data such as tachograph records, track maintenance, trailer maintenance and compliance',
    lamp: 'red',
    state: 'not yet — and here is why',
    today:
      'Nothing of this is built, and it should not be yet. Tachograph, maintenance and compliance together are a fleet-compliance system, not a job sheet. A man with five wagons runs that on a wall planner and a folder, and he is not wrong to.',
    next:
      'The one slice worth doing first is the smallest: a due date and a lamp per wagon and per trailer, the same shape as the job lamps, so an MOT or a safety inspection shows up before it bites instead of after a gate is shut. Everything else in that note waits until a driver actually asks for it.',
  },
];

// ── WHAT IT WILL NOT DO ───────────────────────────────────────────────────────
// Said on the page rather than in a policy nobody opens. These are the four things a haulier
// has been sold before and does not want again.
export const WILL_NOT = [
  'It will not track where a driver goes. The phone is his, and the book does not watch it.',
  'It will not ask for a telematics box, a dongle or anything fitted to the wagon.',
  'It will not make anybody log in to send a paper. The driver needs no account at all.',
  'It will not sell or share a single job, customer or rate. There is nobody to sell it to.',
];