import { BookMark, ArchiveMark, LockMark, MicMark, LoadMark, PlateMark, GateMark } from '@/components/roadrunner/RoadrunnerMarks';

// ── ONE RAIL, AND EVERY ROOM ON IT ────────────────────────────────────────────
// Brian, 15 December: "why nav not quite right bro... and when click on other pages
// something don't feel like us". Then again on 20 December, about the same rail: the pages
// still felt old, and there was no proper wiring between them.
//
// He was right both times, and the second fault was the worse one. The rail carried five
// doors, and two of the rooms a driver actually uses — the job sheet and the readings —
// were not on it. They were reached by a second little strip that appeared only inside the
// book, so the product had two menus again, one of them hidden inside a room. A man could
// not get to his own job sheet from anywhere except the book, and from the front page he
// could not get to it at all. Finished work nobody can find is the same as not built.
//
// So the second strip is gone and everything is on the one rail. Six doors, in the order a
// haulier meets the work: the load comes in on the sheet, it is priced in the book, the
// papers go behind it, the readings say what will stop the wagon, the rules say what the
// book will and will not do, and the last door is his to talk back through.
//
// ── WHY THE YARD IS NOT ON IT ANY MORE ────────────────────────────────────────
// The yard was the first door and it was the page you were already standing on. The bird and
// the name above the rail are the way home — they always were — so a door back to the yard
// was a door into the room you were in. Standing in the yard now lights no door at all,
// which is the truth of it: the yard is the sign, not a room behind it.
//
// Six names, each short enough to stand on one line on the narrowest glass anybody carries,
// so nothing breaks in half and nothing has to be swiped sideways to be found. The pages
// behind them keep their full titles; this is the word painted on the door.
export const YARD_DOORS = [
  { key: 'jobs', label: 'the job', gloss: 'one load', to: '/roadrunner/jobs', Mark: LoadMark },
  { key: 'book', label: 'the book', gloss: 'every ticket', to: '/roadrunner/book', Mark: BookMark },
  { key: 'archive', label: 'the papers', gloss: 'PODs, CMRs', to: '/RoadrunnerArchive', Mark: ArchiveMark },
  // ── THE MOTOR HAS ITS OWN DOOR NOW ──────────────────────────────────────────
  // James, 15 December, third note: tachograph records, truck and trailer maintenance,
  // compliance documents. That is not a job and it is not a ticket, so it is not hidden
  // inside either of them: a calibration date and an inspection are the things that take the
  // licence away, and a man should not have to go looking for them behind his paperwork.
  // Seven doors, and the names are still short enough to stand on one line of a handset.
  { key: 'trucks', label: 'the wagon', gloss: 'tacho, tests', to: '/roadrunner/trucks', Mark: GateMark },
  { key: 'readings', label: 'readings', gloss: 'what stops you', to: '/roadrunner/readings', Mark: PlateMark },
  // ── "THE RULES" WAS THE WRONG WORD ─────────────────────────────────────────
  // Brian, 20 December: "why are rules so long? is rules right word?" It is not. A man's
  // own book does not rule him, and a page called the rules invites the one thing this
  // product must never look like: somebody else's terms. What the page actually carries is
  // what the book will do for him and what it will not pretend to do — so the door says
  // "our word", which is a thing a haulier gives you and then keeps, and it is the same
  // word Gene Autry's code uses two doors further down the page.
  { key: 'rules', label: 'our word', gloss: 'what it will do', to: '/RoadrunnerTerms', Mark: LockMark },
  { key: 'word', label: 'your say', gloss: 'no name needed', to: '/roadrunner/what-it-costs', Mark: MicMark },
];