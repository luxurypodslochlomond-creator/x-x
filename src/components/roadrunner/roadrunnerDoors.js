import { BookMark, ArchiveMark, LockMark, MicMark, RoadMark } from '@/components/roadrunner/RoadrunnerMarks';

// ── THE FIVE DOORS, IN ONE PLACE ──────────────────────────────────────────────
// Brian, 15 December: "why nav not quite right bro... and when click on other pages
// something don't feel like us". He was feeling a real fault, and it was this: the yard
// had six doors on its rail and the working pages had three different ones on a dark
// masthead, so the product changed its own menu when a man walked through a door. Two
// lists of doors is two products wearing one name.
//
// So there is one list. Every page of Roadrunner draws the same doors in the same order,
// from this file, and the only thing that changes from page to page is which one is lit.
// Adding a room means adding it here once.
//
// ── AND THE WAY OUT CAME OFF IT ───────────────────────────────────────────────
// The sixth door was the way out, back to UF51. Brian, an hour later: "top nav not have
// way out not useful for this". He is right. On his own front page a man does not need a
// door back to the yard he is already standing in, and the one door on the rail that led
// off the product was the one nobody pressed. What is left is the work, in the order a
// haulier meets it: what this is, the book, the papers behind it, the conditions, and the
// page that asks what the job costs him. Five doors also means five widths on a handset,
// so each name can be read at a glance instead of being squeezed into a sliver.
export const YARD_DOORS = [
  { key: 'front', label: 'the yard', gloss: 'what it is', to: '/roadrunner', Mark: RoadMark },
  { key: 'book', label: 'the book', gloss: 'every ticket', to: '/AdminRoadrunnerInvoices', Mark: BookMark },
  { key: 'archive', label: 'the papers', gloss: 'PODs, CMRs', to: '/RoadrunnerArchive', Mark: ArchiveMark },
  { key: 'rules', label: 'the conditions', gloss: 'ten plain lines', to: '/RoadrunnerTerms', Mark: LockMark },
  { key: 'word', label: 'tell it straight', gloss: 'no name needed', to: '/roadrunner/what-it-costs', Mark: MicMark },
];