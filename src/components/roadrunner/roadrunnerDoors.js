import { CabMark, LoadMark, TicketMark, UnitMark } from '@/components/roadrunner/RoadrunnerMarks';

// ── FOUR DOORS, AND THE REST INSIDE THEM ──────────────────────────────────────
// Brian, 31 December: "it feels bloated to me bro and not smooth as fuck... doesn't feel like
// one app to me either in places."
//
// He was right, and the fault was arithmetic. This rail has been five, six, then seven doors,
// and every one of them was added for a good reason on its own. Seven good reasons still make
// a menu a man has to read, and a menu he has to read is the opposite of a tool.
//
// So: four. And the four are not the product's rooms, they are the four things a haulier
// actually does in a day. The run he is on. The work he has taken in. The money owed for it.
// The kit and the men that carry it. Everything else is not a room of its own — it is a part
// of one of those four, reached from inside it, which is where a man looks for it anyway.
//
//   papers   (the archive)      → inside the invoices, because a POD is what gets a ticket paid
//   the crossing                → inside the papers, because it is the papers a border asks for
//   hours    (the readings)     → inside the wagons, because it is the wagon and the man it stops
//   needs you (the reading)     → the one line at the top of the cab, and the band on the sheet
//
// Nothing is deleted and nothing is orphaned. Every address still opens, every page still
// stands, and each one is linked from the door it belongs behind. What has gone is the list.
//
// The order is the day: what is on, what is owed, what is paid, what carries it.
export const YARD_DOORS = [
  // The run on the road — the screen a man is holding when he is working.
  // Its mark is the wheel, not the road: a road is what the wagon is on, and this door is where
  // the man sits. Brian asked the question on 31 December and was right to.
  { key: 'cab', label: 'cab', gloss: 'the run on the road', to: '/roadrunner/cab', Mark: CabMark },
  // The sheet: everything he has taken in, written before it is ever priced — and the reading
  // of it. The reading room has its own address and is reached from
  // the band on the sheet — and it used to light no door at all, so a man who opened it found a
  // rail with nothing lit under it and could not tell where in the book he was standing. It is a
  // reading of the work, so it lights the work.
  { key: 'jobs', label: 'jobs', gloss: 'all your jobs', to: '/roadrunner/jobs', Mark: LoadMark, also: ['digestion'] },
  // The money. The papers sit behind this door because they are what the money rests on.
  // A ticket, not a folded page: the money door is the one mark that has to look like freight.
  { key: 'book', label: 'invoices', gloss: 'draft, sent, paid', to: '/roadrunner/book', Mark: TicketMark, also: ['archive', 'crossing'] },
  // The motor and the men, and the hours that decide whether either can go.
  { key: 'trucks', label: 'wagons', gloss: 'wagons, drivers, hours', to: '/roadrunner/trucks', Mark: UnitMark, also: ['readings'] },
];