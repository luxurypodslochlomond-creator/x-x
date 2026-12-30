// ── THE THREE NUMBERS A BOOTH ACTUALLY READS ─────────────────────────────────
// The crossing room already knew a man was carrying a GMR and an MRN, and it ticked them off
// like a shopping list. But a tick is a memory, and at a barrier nobody wants a memory — they
// want the number. The one thing that has never had anywhere to live on this phone is the
// number itself, so a man with the job open in one hand was still getting out his wallet,
// unfolding a printout, and reading it out in the rain.
//
// Three, and only three, because these are the three that stop a wagon:
//
//   GMR — the Goods Movement Reference. No GMR, no boarding at Dover or the Tunnel. It is the
//   one string a booth asks for first, and it is short enough to read out loud.
//
//   ELO — the French smart-border reference. A different system at a different fence, and a
//   man crossing at Calais or Dunkirk meets it before he meets anything else.
//
//   MRN — the Movement Reference Number of the customs declaration. The load's permission to
//   move, and the number every other paper is filed against.
//
// The trailer registration and the CMR number were considered and left out on purpose: both
// are printed on a document he is already carrying, and neither is asked for at a booth window
// on its own. Three is what fits on one line of a phone without becoming a filing cabinet.
export const BORDER_CODES = [
  { key: 'gmr', label: 'GMR', said: 'the number the booth reads' },
  { key: 'elo', label: 'ELO', said: 'the french smart border' },
  { key: 'mrn', label: 'MRN', said: 'the declaration behind it' },
];

export const codeOf = (job, key) => String(job?.[key] ?? '').trim();

// Only the ones he has actually written in, so a job with no crossing on it shows nothing
// rather than three empty boxes reminding him of a border he is not going near.
export const presentCodes = (job) =>
  BORDER_CODES.filter((code) => codeOf(job, code.key).length > 0);