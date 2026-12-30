// ── CLEAN, OR CLAUSED ────────────────────────────────────────────────────────
// Every POD this book has ever kept said the same thing: a load arrived, somebody signed, here
// is the picture. That is only half of what a signature means. A signature can also say the
// load arrived short, or wet, or with two pallets crushed — and a driver who writes that on the
// paper but cannot write it in the book is a driver whose own note exists only in ink on a sheet
// that goes in a bag and is never seen again.
//
// So a drop is one of two things, and it is the driver's word, not a machine's:
//
//   clean — it came off as it went on. The ordinary case, and the default.
//   claused — it did not, and here is what was wrong, in his words, at the gate, with the clock
//   on it and a photograph behind it.
//
// ── WHAT THIS IS NOT ─────────────────────────────────────────────────────────
// It is not a legal determination and the book never pretends one. It does not decide whether a
// carrier is liable, whether a clause is effective, or whether a customer has to accept it. What
// it does is the only thing a phone honestly can: record, at the moment it happened, what the man
// on the spot said, and carry that sentence unaltered onto the paperwork the customer receives.
// A note that is written at the gate and printed on the invoice is worth a great deal more than
// an argument three weeks later; a note the software tidied up would be worth nothing at all, so
// nothing here rewrites, shortens or improves his words.
export const CLEAN = 'clean';
export const CLAUSED = 'claused';

export const isClaused = (job) => job?.pod_condition === CLAUSED;
export const clauseNote = (job) => String(job?.pod_clause_note || '').trim();
export const clauseAt = (job) => job?.pod_clause_at || '';

// What the ticket prints. Empty on a clean drop, because a clean drop has nothing to add — and a
// line saying "no damage" on every invoice trains a customer to stop reading the line that
// matters on the one that does.
export const clauseForTicket = (job) => (isClaused(job) ? clauseNote(job) : '');