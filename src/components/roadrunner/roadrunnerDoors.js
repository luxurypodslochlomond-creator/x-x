import { BookMark, ArchiveMark, LockMark, MicMark, RoadMark, GateMark } from '@/components/roadrunner/RoadrunnerMarks';

// ── THE SIX DOORS, IN ONE PLACE ───────────────────────────────────────────────
// Brian, 15 December: "why nav not quite right bro... and when click on other pages
// something don't feel like us". He was feeling a real fault, and it was this: the yard
// had six doors on its rail and the working pages had three different ones on a dark
// masthead, so the product changed its own menu when a man walked through a door. Two
// lists of doors is two products wearing one name.
//
// So there is one list. Every page of Roadrunner draws the same six doors in the same
// order, from this file, and the only thing that changes from page to page is which one
// is lit. Adding a room means adding it here once.
//
// The gloss is the one line that says what is behind the door, so nobody has to open it
// to find out. On a handset the doors scroll sideways rather than shrinking, because a
// dash you cannot read is a dash you do not use.
export const YARD_DOORS = [
  { key: 'front', label: 'the yard', gloss: 'what it is', to: '/roadrunner', Mark: RoadMark },
  { key: 'book', label: 'the book', gloss: 'every ticket', to: '/AdminRoadrunnerInvoices', Mark: BookMark },
  { key: 'archive', label: 'the papers', gloss: 'PODs, CMRs', to: '/RoadrunnerArchive', Mark: ArchiveMark },
  { key: 'rules', label: 'the conditions', gloss: 'ten plain lines', to: '/RoadrunnerTerms', Mark: LockMark },
  { key: 'word', label: 'tell it straight', gloss: 'no name needed', to: '/roadrunner/what-it-costs', Mark: MicMark },
  // The way out lives on the dash, not in the footer. A footer is the last thing a man
  // reads on a page he has already given up on; the door out of the yard belongs with the
  // other doors, where he looked for it in the first place.
  { key: 'out', label: 'the way out', gloss: 'back to UF51', to: '/', Mark: GateMark },
];