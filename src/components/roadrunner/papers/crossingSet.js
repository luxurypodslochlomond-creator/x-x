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
      { key: 'insurance', name: 'Insurance + green card', said: 'some countries still ask' },
      { key: 'test', name: 'Test certificate', said: 'wagon and trailer' },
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

export const ALL_PAPERS = CROSSING_GROUPS.flatMap((group) => group.items);
export const CROSSING_COUNT = ALL_PAPERS.length;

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