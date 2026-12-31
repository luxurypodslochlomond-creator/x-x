import { book } from '@/components/roadrunner/bookStore';
import { workLinks, papersForJob } from '@/components/roadrunner/workLinks';

// ── ONE CROSSING, ONE LIST, ONE LAMP A LINE ───────────────────────────────────
// Brian, 27 December: "so much paperwork bro needs to be in right place etc no mistakes bro...
// seems like lots of word to me still... simple bri simple mind traffic lights bri".
//
// He was reading the old plate: nineteen papers, each with a paragraph of explanation, and a
// page of habits under them. Every word of it was true and none of it was usable at a barrier.
// A man does not want to be taught what a CMR is while a gate is open. He wants to know, in one
// look, which of them he has got and which he has not.
//
// So the essays are gone. A paper is now a name, four or five words about it, and a lamp. The
// lamp is the whole interface: amber is still to get, green is in the cab. That is a traffic
// light, which is the one thing on a road nobody has ever had to be taught to read.
//
// ── WHAT HAS NOT CHANGED, AND MUST NOT ──────────────────────────────────────
// The set itself is the same set. Nothing was dropped for being hard to say, because a paper
// dropped to save a line is the paper that stops the wagon. And the plate still does not claim
// to be law: the rules move, and the last line still sends him to whoever files his
// declarations. What was cut is the explaining, not the list.
export const CROSSING_GROUPS = [
  {
    key: 'load',
    name: 'the load',
    items: [
      { key: 'cmr', name: 'CMR note', said: 'three copies, signed twice' },
      { key: 'mrn', name: 'MRN + declaration', said: 'the number the port reads' },
      { key: 'gmr', name: 'GMR', said: 'no GMR, no boarding' },
      { key: 'safety', name: 'Safety + security entry', said: 'the EU wants it before you land' },
      { key: 't1', name: 'T1 transit', said: 'going past the first country' },
      { key: 'port', name: 'Port reference', said: 'no reference, no sailing' },
      { key: 'eori', name: 'EORI, both ends', said: 'commonest reason for turning round' },
      { key: 'commercial', name: 'Invoice + packing list', said: 'the value comes off this' },
      { key: 'goods', name: 'Papers the goods need', said: 'licence, health, ADR instruction' },
    ],
  },
  {
    key: 'wagon',
    name: 'the wagon',
    items: [
      { key: 'community', name: 'Community licence', said: 'certified copy in the cab' },
      { key: 'v5c', name: 'V5C', said: 'or a certified copy' },
      { key: 'trailer', name: 'Trailer registration', said: 'GB trailers need their own' },
      { key: 'insurance', name: 'Insurance + green card', said: 'some countries still ask' },
      { key: 'cmr_insurance', name: 'CMR liability cover', said: 'not the wagon policy' },
      { key: 'test', name: 'Test certificate', said: 'wagon and trailer' },
      { key: 'atp', name: 'ATP certificate', said: 'only if the box is on' },
      { key: 'permits', name: 'Permits', said: 'beyond the EU, you need one' },
      { key: 'tolls', name: 'Tolls + vignettes', said: 'bought before the barrier' },
      { key: 'booking', name: 'Ferry booking', said: 'first thing asked at check-in' },
    ],
  },
  {
    key: 'man',
    name: 'the man',
    items: [
      { key: 'licence', name: 'Licence + CPC', said: 'both in date, on you' },
      { key: 'tacho', name: 'Tacho card + printout', said: 'with the crossing in it' },
      { key: 'posting', name: 'Posting declaration', said: 'done before you sail' },
      { key: 'attestation', name: 'Attestation', said: 'France, Germany, Austria, Italy' },
      { key: 'adr', name: 'ADR card', said: 'only if the load is classed' },
      { key: 'passport', name: 'Passport', said: 'the only thing at passport control' },
    ],
  },
];

// ── SIX THAT WERE MISSING, AND HOW THEY WERE FOUND ───────────────────────────
// Brian, 29 December: "anything else bro you sure covered everything cross border... nothing
// missed or tossed?" The honest answer was no. Reading the set back against what actually
// stops a wagon at Dover, six papers were not on it — and none of them is exotic:
//
//   GMR — the Goods Movement Reference. Since the UK left, this is the single thing that stops
//   a wagon boarding at Dover or the Tunnel. It was not named at all, and "port reference" was
//   standing in for it, which is the kind of vagueness that reads as covered and is not.
//
//   Safety and security entry — the EU has wanted an entry summary declaration before the load
//   lands since its own system came in. Separate from the customs declaration, and separate
//   from the MRN, so it cannot hide behind either.
//
//   Trailer registration — a GB trailer over 750kg going abroad needs its own registration and
//   its own certificate in the cab. A wagon's V5C has never covered the trailer behind it.
//
//   CMR liability cover — the wagon's policy is not the carrier's liability. Two different
//   pieces of paper, and the second is the one that answers when a load is damaged.
//
//   ATP certificate — the fridge unit's own certificate. His trade is fridges, so for him this
//   is not an edge case, it is most of the year.
//
//   Permits — not needed across the EU under the agreement, and needed the moment he goes past
//   it. One line, because the exception is what catches a man out.
//
// NOTHING WAS TOSSED TO MAKE ROOM. Not one line came off the list to pay for these six: the
// room was already built to hold a lamp a line, and a paper removed to keep a page tidy is the
// paper that stops a wagon at a barrier. The set only ever grows.

export const ALL_PAPERS = CROSSING_GROUPS.flatMap((group) => group.items);
export const CROSSING_COUNT = ALL_PAPERS.length;

// ── NOT ALL OF THEM BELONG TO THE SAME THING ──────────────────────────────────
// Brian, 29 December: "seems wrong one tick covers every crossing bro". He was reading a real
// fault, not a preference: one CMR tick was standing for every load he had on, so a man with two
// crossings running at once had one answer covering both. At a barrier that is the worst kind of
// wrong — it is confidently wrong.
//
// The set was always two sets, and it should have said so:
//
//   THE CAB — the wagon and the man. One wagon, one man, one wallet in the door pocket, so one
//   tick each is the plain truth. These stay exactly where they were, on the same key, so every
//   tick he has already made is still his.
//
//   THE LOAD — the CMR, the MRN, the T1, the port reference, the EORI, the commercial invoice,
//   the goods papers. These belong to a crossing and not to a phone, so each is marked against
//   the load it is for. Two loads on, two CMRs, two answers, no lying to himself at a gate.
export const LOAD_GROUP_KEY = 'load';
export const LOAD_PAPER_KEYS = new Set(
  CROSSING_GROUPS.filter((group) => group.key === LOAD_GROUP_KEY)
    .flatMap((group) => group.items.map((item) => item.key))
);
export const CAB_PAPERS = ALL_PAPERS.filter((paper) => !LOAD_PAPER_KEYS.has(paper.key));
export const CAB_COUNT = CAB_PAPERS.length;
export const LOAD_COUNT = LOAD_PAPER_KEYS.size;

// ── THE TICKS LIVE ON THE PHONE ───────────────────────────────────────────────
// Not on a server, and not in the book's own records: a tick is "it is in the cab today", and
// today is the phone in his hand. It is also the only honest place for it — a green lamp that
// came from somebody else's server would be a claim about a plastic wallet in a door pocket,
// which no server can see.
const HELD_KEY = 'roadrunner:crossing:v1';

export const readHeld = () => {
  try {
    return JSON.parse(localStorage.getItem(HELD_KEY) || '{}') || {};
  } catch {
    return {};
  }
};

export const writeHeld = (held) => {
  try {
    localStorage.setItem(HELD_KEY, JSON.stringify(held || {}));
  } catch {
    /* A full phone still keeps the list on screen; the ticks are a convenience, not the record. */
  }
};

// ── AND THE LOAD'S OWN TICKS, ONE SET A LOAD ──────────────────────────────────
// Under its own key rather than folded into the cab's, for one reason that matters: a book kept
// before this existed keeps every tick it already had, and nothing has to be migrated to make the
// change safe. A man's marks are his marks, and a fix is not allowed to cost him one.
const LOADS_KEY = 'roadrunner:crossing:loads:v1';

const readAllLoads = () => {
  try {
    const held = JSON.parse(localStorage.getItem(LOADS_KEY) || '{}');
    return held && typeof held === 'object' ? held : {};
  } catch {
    return {};
  }
};

export const readLoadHeld = (jobId) => (jobId ? readAllLoads()[jobId] || {} : {});

export const writeLoadHeld = (jobId, held) => {
  if (!jobId) return;
  try {
    const all = readAllLoads();
    all[jobId] = held || {};
    localStorage.setItem(LOADS_KEY, JSON.stringify(all));
  } catch {
    /* A full phone still shows the list; the ticks are a convenience, not the record. */
  }
};

// ── AND THE LOADS, SO NOTHING IS MISSED ───────────────────────────────────────
// Brian: "kind could be missing loads". He is right that a list of papers with no loads beside
// it can be complete while a load is naked. So the room reads his own book and puts a lamp
// against every load it can see: green when a paper is attached to that job number on a ticket,
// amber when there is nothing behind it. No model, no guessing at what a file is — a document
// that names the job number is a document for that load, and one that does not, is not counted.
export const loadsAndPapers = (limit = 8) => {
  const invoices = book.RoadrunnerInvoice.list() || [];
  const jobs = book.RoadrunnerJob.list() || [];
  const links = workLinks(jobs, invoices);
  return jobs.slice(0, limit).map((job) => {
    const matches = links.get(job.id) || [];
    const invoice = matches.length === 1 ? matches[0] : null;
    return { job, papers: papersForJob(job, invoice, jobs).filter((doc) => doc.file_uri).map((doc) => ({ doc, invoice })) };
  });
};

// ── WHICH WAY HE IS GOING ─────────────────────────────────────────────────────
// Brian, 31 December: "you sure nothing missed across all of Europe and any documents... nothing
// missed and all connected". It was a fair question and the room could not answer it, because
// the set did not know which way the wagon was pointing. A man coming home was being asked for
// a GMR he would never be asked for — and a list that asks for the wrong paper teaches a man to
// ignore the list, which is exactly how a real paper gets missed.
//
// Two legs, and ONLY the four that genuinely differ are marked. Everything else stays on both,
// because a set that drops a paper to look tidy is the set that stops a wagon at a barrier.
//
// This is the yard's reading and it says so, in the same breath as the rest of the room: the GMR
// is what a wagon is asked for to board at Dover or the Tunnel, the safety and security entry is
// what the EU wants before the load lands, a posting declaration is made before a man works on
// the other side, and an attestation is carried for the countries that ask for one. Coming the
// other way, none of the four is asked for. The man who files his declarations still settles it.
export const LEGS = [
  { key: 'out', name: 'going out', said: 'UK to the other side' },
  { key: 'back', name: 'coming back', said: 'the other side to the UK' },
];

const OUT_ONLY = {
  gmr: 'asked to board, leaving the UK',
  safety: 'the EU wants it before the load lands',
  posting: 'made before you sail',
  attestation: 'carried for the countries that ask',
};

export const onThisLeg = (paper, leg) => leg !== 'back' || !OUT_ONLY[paper.key];
export const offLegReason = (paper) => OUT_ONLY[paper.key] || '';

const LEG_KEY = 'roadrunner:crossing:leg:v1';
export const readLeg = () => {
  try {
    return localStorage.getItem(LEG_KEY) === 'back' ? 'back' : 'out';
  } catch {
    return 'out';
  }
};
export const writeLeg = (leg) => {
  try {
    localStorage.setItem(LEG_KEY, leg === 'back' ? 'back' : 'out');
  } catch {
    /* The switch still works for this visit; it just will not be remembered. */
  }
};