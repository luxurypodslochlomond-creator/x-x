// ── THE BOOK'S OWN READING OF A REQUIREMENT ──────────────────────────────────
// Brian, 20 December: "make conversation within have your say so can sort out any issue in the
// slot... and maybe even prevent... intelligence behind any requirements... if things don't go
// to plan can hold up payment... documentation and photos... zero loss against compliance...
// start with UK first, but mind cross border and USA entry for a driver in a truck."
//
// That is one idea, and this is it in one place. A driver says what has gone wrong in his own
// words; the book answers with the four things that actually matter at the slot: what this
// touches, what to do now, what to keep, and whether the money should be held until it is
// sorted. It answers from a table written here, on the phone, with no request and no signal,
// because a man at a barrier with one bar of signal cannot wait for a server to think.
//
// Two rules hold this honest, and both are said to the driver rather than buried:
//   1. It is the yard's reading of the requirements, not a ruling. Your clearing agent, your
//      transport manager and the officer at the booth decide — not this page.
//   2. It starts in the UK, because that is where the book's loads are, and it carries the
//      cross-border and USA lines beside it rather than pretending the UK is the world.
//
// Nothing here is stored, sent or measured. The words a driver types stay on the handset until
// he chooses to send the case in, and the photographs he keeps stay in the phone's own store.

const UK = 'UK';
const XB = 'UK and cross-border';
const US = 'USA entry';

export const INTEL = [
  {
    key: 'gate',
    ask: 'held at the gate',
    words: ['gate', 'barrier', 'refused', 'turned away', 'held', 'hold', 'won’t tip', 'wont tip', 'rejected', 'consignee refused'],
    scope: XB,
    title: 'a load held at the gate',
    now:
      'Do not leave the barrier without the reason written down. Ask the gate for the refusal in writing, or the name and time of whoever refused it, and photograph the load as it stands — sealed or broken — before you move a wheel.',
    keep: [
      'the gate’s own refusal, or the name and time of who gave it',
      'a photograph of the seal, and of the load as it stands',
      'every paper the gate was reading, in full',
      'the time you arrived and the time you left',
    ],
    hold: true,
    holdWhy:
      'A load held at the gate has not been delivered. An invoice for a delivery that did not happen is the first line a customer disputes, so hold the line until the reason is written down.',
  },
  {
    key: 'pod',
    ask: 'no signature / POD',
    words: ['pod', 'signature', 'signed', 'damage', 'damaged', 'short', 'missing', 'claim', 'delivery note', 'cmr signed'],
    scope: UK,
    title: 'a delivery with no signature on it',
    now:
      'Get the signature, or get the reason. If the consignee will not sign, write the time, their name and why on the note in front of them, and photograph the note and the load before you pull off the bay.',
    keep: [
      'the signed POD — or the note of refusal, in their presence',
      'photographs at the gate, before anything is touched',
      'the consignee’s name and the time of delivery',
    ],
    hold: true,
    holdWhy:
      'Without a signature the delivery is only your word. Hold the invoice until the paper exists, because a claim raised three weeks later with no photograph is a claim you lose.',
  },
  {
    key: 'rate',
    ask: 'the rate changed',
    words: ['rate', 'price', 'reprice', 'short paid', 'short-paid', 'deduction', 'underpaid', 'quoted', 'agreed a price', 'money'],
    scope: UK,
    title: 'a rate that moved',
    now:
      'Nothing gets repriced quietly. Put what was quoted, what is being charged and the reason on the invoice itself, in the open, so the customer reads the change instead of finding it.',
    keep: [
      'the rate as first quoted — the message, the email, the note',
      'the reprice line printed on the invoice',
      'the customer’s own reference for the load',
    ],
    hold: true,
    holdWhy:
      'Hold the disputed line, not the whole ticket. The rest of the week’s work was done and is owed, and holding all of it turns a query about one load into an argument about the month.',
  },
  {
    key: 'customs',
    ask: 'customs / T1 / MRN',
    words: ['t1', 'mrn', 'customs', 'transit', 'eori', 'declaration', 'seal', 'dover', 'calais', 'export', 'import', 'clearance'],
    scope: XB,
    title: 'a declaration that does not match the load',
    now:
      'Match the paper to the wagon before the barrier, not at it. The MRN on the paper has to be the MRN the office actually filed, and the seal number on the paper has to be the seal on the back doors.',
    keep: [
      'the T1 and its MRN, photographed whole',
      'the seal number, and the seal itself before it is broken',
      'the port or tunnel reference for the crossing',
      'the time you arrived at the barrier',
    ],
    hold: true,
    holdWhy:
      'A load that has not cleared has not been delivered, and a zero-rated run abroad needs its papers before the invoice can stand at all. Hold until the declaration matches.',
  },
  {
    key: 'hours',
    ask: 'the hours',
    words: ['hours', 'tacho', 'tachograph', 'driving time', 'infringement', 'roadside', 'dvsa', 'rest', 'break', 'printout'],
    scope: UK,
    title: 'the hours, at the roadside',
    now:
      'Nobody at the border asks; the roadside does. Print the day, write the manual entries in your own words, and keep the printout with the load it belongs to rather than loose in the cab.',
    keep: [
      'the printout for the day of the crossing or the hold',
      'manual entries, written as you would say them',
      'the time of any hold — a gate’s delay is not your rest',
    ],
    hold: false,
    holdWhy: 'The money is not what is at risk here. The licence is.',
  },
  {
    key: 'adr',
    ask: 'dangerous goods / ADR',
    words: ['adr', 'dangerous', 'hazard', 'orange plate', 'class', 'un number', 'chemical', 'bulk'],
    scope: XB,
    title: 'a classed load',
    now:
      'The class on the plate is the class on the instruction. If the two do not agree, the wagon does not move, whatever the office says on the phone.',
    keep: [
      'the ADR vocational certificate',
      'the instruction in writing for what is actually on board',
      'a photograph of the orange plates as they were',
    ],
    hold: true,
    holdWhy:
      'A classed load that was not carried as classed is a load nobody can invoice honestly, and the fine lands on the driver. Hold until the instruction matches the wagon.',
  },
  {
    key: 'tunnel',
    ask: 'the tunnel',
    words: ['tunnel', 'mont blanc', 'fréjus', 'frejus', 'gotthard', 'channel', 'convoy', 'shuttle'],
    scope: XB,
    title: 'a tunnel, which is a gate with no border post in it',
    now:
      'Book the convoy before the mouth. A tunnel keeps its own hours and moves classed loads in its own convoys, so turning up is not the same as getting through, and the check is at the gate and not at the barrier.',
    keep: [
      'the booking and the convoy time you were given',
      'the class of the load',
      'the time you were held at the mouth',
    ],
    hold: true,
    holdWhy:
      'A hold at the mouth spends the day’s hours standing still. Hold the line until the delay is written down, because that delay is the reason the load is late and not you.',
  },
  {
    key: 'usa',
    ask: 'USA entry',
    words: ['usa', 'america', 'us border', 'fmcsa', 'eld', 'i-94', 'cabotage', 'canada', 'mexico', 'state line', 'dot'],
    scope: US,
    title: 'entering the United States with a load',
    now:
      'It is a different book. An ELD, a current medical card, an entry document and a load that is not domestic cabotage — and the officer at the booth decides, not the yard, not the customer and not this page.',
    keep: [
      'the ELD record for the day of entry',
      'the entry document and the passport, photographed',
      'the load’s origin and destination in writing',
      'the time at the booth and the name of the officer, if one is given',
    ],
    hold: true,
    holdWhy:
      'A load that is refused at the booth has not crossed, and a run that turns out to be cabotage is not a run this book can price. Hold until the entry is recorded.',
  },
  {
    key: 'weigh',
    ask: 'overweight',
    words: ['weight', 'overweight', 'weighbridge', 'axle', 'tonnes', 'tons', 'kg', 'payload'],
    scope: UK,
    title: 'a weight that does not add up',
    now:
      'Weigh it before you leave, and keep the ticket. An overload found at a checkpoint comes off the wagon where it is found, and the fine is the driver’s.',
    keep: ['the weighbridge ticket', 'the collection note with the declared weight', 'a photograph of the axle plate'],
    hold: false,
    holdWhy: 'The money is not the thing at risk on this one.',
  },
  {
    key: 'fine',
    ask: 'a fine or a notice',
    words: ['fine', 'penalty', 'notice', 'pcn', 'parking', 'ticket', 'clamp', 'fixed penalty', 'court', 'summons'],
    scope: UK,
    title: 'a notice through the door',
    now:
      'Photograph it the day it lands, all four corners and the date, and write down where you actually were at that time. A notice answered in the first fortnight is a letter; the same notice at three months is a debt.',
    keep: [
      'the notice, photographed whole, with the date it arrived',
      'where you were, from your own records',
      'any photograph of the place, or of the sign',
    ],
    hold: false,
    holdWhy: 'This one is answered with paper, not with money held back.',
  },
  {
    // ── THE RUN OUT, BECAUSE THESE WAGONS GO OVER THE WATER ───────────────────
    // Brian, 20 December: "they travel Europe a lot from UK and back". A book that only knows
    // the UK is a book for half the work these men do, so the continent is in the table and it
    // is in it honestly: three things stop a wagon over there, and not one of them is the
    // border itself.
    key: 'europe',
    ask: 'the run out through Europe',
    words: ['europe', 'france', 'belgium', 'germany', 'spain', 'holland', 'netherlands', 'italy', 'poland', 'vignette', 'toll', 'maut', 'péage', 'peage', 'abroad', 'rotterdam', 'antwerp', 'dunkerque', 'lyon', 'cabotage'],
    scope: 'Europe, from the UK',
    title: 'the run out through Europe',
    now:
      'Three things get a wagon stopped on the continent, and none of them is the border: a vignette or a toll that was never bought, a low-emission zone entered without a sticker, and a load declared for one country and delivered in another. Buy the vignette before the port, check the zone on the actual route, and match the declaration to where the load really ends. Cabotage is the fourth: three operations inside a country in seven days, and the fourth is the one that gets the wagon parked.',
    keep: [
      'the vignette or the toll receipt, photographed the day it was bought',
      'the zone sticker or the city registration for every place on the route',
      'the declaration and the country of destination exactly as written',
      'the fuel and ferry receipts that show where the wagon actually was',
    ],
    hold: true,
    holdWhy:
      'A fine in a zone lands on the operator weeks later, in a language nobody in the office reads, and it is deducted from the run that caused it. Hold the line until every receipt and every notice for that run is in the case, so the week is priced once and priced right.',
  },
  {
    // ── THE WAY HOME IS THE CROSSING THAT CATCHES PEOPLE ──────────────────────
    // Every driver knows the way out. The way back in is where the paperwork has to be right
    // before the wheels are on the ramp, and it is the half of the job that gets no attention.
    key: 'home',
    ask: 'coming back into the UK',
    words: ['back to uk', 'coming back', 'return', 'import', 'gvmr', 'gvms', 'kent', 'folkestone', 'entry summary', 'safety and security', 'import declaration', 'home load'],
    scope: 'UK, on the way home',
    title: 'coming back in',
    now:
      'The way home is the crossing that catches people, not the way out. A goods movement reference has to exist before the wagon presents at the port, the import declaration has to describe what is actually on the trailer, and the last hundred miles are under their own rules. A reference that was made for a different load is the same as no reference at all.',
    keep: [
      'the goods movement reference, and the declaration behind it',
      'the CMR and the seal number as they crossed, not as they were booked',
      'the time the wagon presented at the port',
      'photographs of the load and the seal at the port, before the ramp',
    ],
    hold: true,
    holdWhy:
      'A load that has not cleared has not been delivered, and the standing time is not the customer’s to argue about if it is written down. Hold the line until the reference and the crossing time are in the case.',
  },
  {
    // ── THE WAGON ITSELF ──────────────────────────────────────────────────────
    // "Mind they know engines and arbours in their trucks" — Brian, 20 December. These men know
    // their machine better than the office does, and a book that talks only about paper is a
    // book written by somebody who has never heard a turbo let go on a hill. This one is for
    // them, in their words, and it is the one entry where the money is not the point.
    key: 'wagon',
    ask: 'the wagon itself',
    words: ['engine', 'gearbox', 'gear box', 'turbo', 'limp', 'warning light', 'fault', 'breakdown', 'broke down', 'clutch', 'overheat', 'overheating', 'coolant', 'adblue', 'brakes', 'air leak', 'differential', 'prop', 'egr', 'dpf', 'regeneration'],
    scope: 'Anywhere the wagon is',
    title: 'the wagon itself',
    now:
      'Limp mode is a decision, not a fault: the engine is protecting itself, and driving through it turns a sensor into a cylinder head. Read the code before you touch the throttle, photograph the dash while the ignition is still on, and put in writing what it was doing when it did it — loaded, empty, on a hill, cold. A fitter can work with that; nobody can work with "it went funny".',
    keep: [
      'a photograph of the dashboard with the warning lit, before the key goes off',
      'the fault code exactly as it is written, not as it is remembered',
      'the mileage and the time it started',
      'the fitter’s report, or the recovery note if it was recovered',
    ],
    hold: false,
    holdWhy:
      'This one is answered with a fitter, not with money held back — but the photograph of the dash is the difference between a fault and an accusation, so take it before anything is switched off.',
  },
];

// What the book says when it cannot place the words at all. It never guesses at a requirement
// it has not been given: a wrong answer at a barrier is worse than an honest one.
export const UNPLACED = {
  key: 'unplaced',
  scope: UK,
  title: 'something the book has not been given',
  now:
    'Then it gets written down as it happened, in your words, and it comes to the two of us. Photograph whatever is in front of you and keep the papers, even the ones that look like nothing — the one that looks like nothing is usually the one that settles it.',
  keep: [
    'a photograph of whatever is in front of you, before anything moves',
    'every paper you were handed, photographed whole',
    'the time, the place and the name of anybody who said no',
  ],
  hold: true,
  holdWhy:
    'If it is not clear what has gone wrong, it is not clear that the work was done. Hold the line until it is written down.',
};

const score = (entry, text) =>
  entry.words.reduce((total, word) => (text.includes(word) ? total + word.length : total), 0);

// The matcher is deliberately simple and deliberately readable: the longest phrase that
// matches wins, because "mont blanc" is a better answer than "held" for the same sentence.
export function readIt(text) {
  const lower = ` ${String(text || '').toLowerCase()} `;
  let best = null;
  let bestScore = 0;
  INTEL.forEach((entry) => {
    const value = score(entry, lower);
    if (value > bestScore) {
      best = entry;
      bestScore = value;
    }
  });
  return best ? { ...best, placed: true } : { ...UNPLACED, placed: false };
}

export function holdLine(answer) {
  if (!answer) return '';
  return answer.hold
    ? `the money: hold it — ${answer.holdWhy}`
    : `the money: it can go out — ${answer.holdWhy}`;
}

// The openers are the six things that actually stop a wagon, in the words a driver would use.
// They are doors into the same answer as typing, so a man in a hurry never has to spell.
// Europe sits beside the UK doors rather than behind them: these wagons cross and come back,
// and the way home is the crossing that catches people. The wagon itself is on the board too,
// because the men using this know their engines and their gearboxes and a book that never
// mentions the machine reads like it was written by somebody who has never been in one.
export const OPENERS = ['gate', 'pod', 'customs', 'home', 'europe', 'tunnel', 'hours', 'adr', 'wagon', 'usa'];

export const SAY_CLOSE =
  'This is the yard’s reading of the requirements, not a ruling. Your clearing agent, your transport manager and the officer in front of you decide — not this page, and not us.';