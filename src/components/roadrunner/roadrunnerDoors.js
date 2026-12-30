import { BookMark, ArchiveMark, LoadMark, PlateMark, UnitMark, WayMark, RoadMark } from '@/components/roadrunner/RoadrunnerMarks';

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
// ── SIX DOORS, IN THE ORDER A DAY RUNS ───────────────────────────────────────
// Brian, 27 December: "nav items and order don't make sense". They did not, and the fault was
// that the rail was a list of the product's rooms rather than a list of a man's day: it began
// with the job and then wandered, and two of its seven doors were not rooms of the work at all
// but the book talking about itself. A man reading a menu of eight things to find his own sheet
// is the treacle he described.
//
// So: six, and the order is the day. What is on (today), what is owed (the book), the papers
// behind it, the motor that carries it, the hours that decide whether it goes, and the reading
// of all of it (the digest) — which is the one door that answers "where is the intelligence".
// "our word" and "your say" left the rail: they are the product explaining itself, and they now
// sit at the foot of the yard, which is the page that gets sent to somebody who has never seen
// any of this. Nothing is orphaned and nothing is guessed at.
//
// The names are one word each, because a door on a handset is a word and a mark, and a word a
// man can read at a glance from the cab is worth more than a title that explains itself.
export const YARD_DOORS = [
  // ── THE FIRST DOOR IS THE ONE A DRIVER OPENS ────────────────────────────────
  // Brian, 30 December, sending the three views: the cab, the yard, the book. The cab is the
  // screen a man is holding when he is working, so it goes first — before the sheet, because the
  // sheet is what he writes at the end and the cab is what he needs at the barrier. It wears the
  // road's own mark: not a dashboard, not a gauge, the road going on.
  { key: 'cab', label: 'cab', gloss: 'the run on the road', to: '/roadrunner/cab', Mark: RoadMark },
  { key: 'jobs', label: 'jobs', gloss: 'all your jobs', to: '/roadrunner/jobs', Mark: LoadMark },
  { key: 'book', label: 'invoices', gloss: 'draft, sent, paid', to: '/roadrunner/book', Mark: BookMark },
  { key: 'archive', label: 'papers', gloss: 'PODs, CMRs', to: '/RoadrunnerArchive', Mark: ArchiveMark },
  // ── THE MOTOR HAS ITS OWN DOOR NOW ──────────────────────────────────────────
  // James, 15 December, third note: tachograph records, truck and trailer maintenance,
  // compliance documents. That is not a job and it is not a ticket, so it is not hidden
  // inside either of them: a calibration date and an inspection are the things that take the
  // licence away, and a man should not have to go looking for them behind his paperwork.
  // ── AND THE MEN ARE ON THE SAME DOOR ────────────────────────────────────────
  // Brian, 29 December: "bro needs to be able to add trucks etc bro and drivers bro". A door
  // called "wagons" that also holds drivers is a door a man does not open looking for a man,
  // so the word on it says both. Still two words, still readable at a glance from the cab.
  // ── THE MARK HAS TO BE THE THING ON THE DOOR ────────────────────────────────
  // "fleet" was wearing a gate and "next" a cracked plate, and neither is what is behind
  // them: a gate is a way out of a yard, and a crack is a broken thing. A man looking for
  // his wagons should see a wagon, and the door that tells him what is coming should show
  // him a road going on. Both marks were already drawn in this hand, so nothing new was
  // needed — they were simply on the wrong doors.
  // ── ONE ROOM, ONE WORD ──────────────────────────────────────────────────────
  // This door said "fleet" while the room behind it said "the motors", the sheet said
  // "wagons", and the driver's own page called it "the fleet" again — four names for one
  // place, and a man has to guess which one he wants. It is "wagons" now, everywhere,
  // because it is the only one of the four a haulier actually says out loud. "Fleet" was
  // also the one word the room's own note disowns: "not a fleet dashboard".
  { key: 'trucks', label: 'wagons', gloss: 'wagons and drivers', to: '/roadrunner/trucks', Mark: UnitMark },
  { key: 'readings', label: 'hours', gloss: 'what stops you', to: '/roadrunner/readings', Mark: PlateMark },
  // ── THE LAST DOOR IS THE ONE HE SITS BEHIND ────────────────────────────────
  // Brian, 29 December: "you sure using tight terminology bro for cowboys without cheese?
  // overview sounds old". It did, because it was not a cowboy's word at all — it was a
  // software word, the one a dashboard puts at the top of a list. No man in a cab has ever
  // said "let me have an overview".
  //
  // The room is not an overview and never was: it is what is in the road ahead, what is
  // behind in the mirrors, and what the dials say underneath. That is a windscreen, and
  // every driver already knows what one is for. One word, no costume, and it names the
  // order the page is actually built in.
  // ── THE LAST DOOR, SAID PLAINLY ────────────────────────────────────────────
  // Brian, 29 December: "not cheesy windscreen obvious". He was right — "windscreen" was a
  // metaphor doing a sign's job, and a man does not say it. So it was called "next" for a day.
  //
  // Brian, 30 December, twice in one night: first "the next button in nav do we need this?", then
  // "I don't understand 'now' and why now". Both were the same fault seen from two sides.
  //
  // "Next" is a wizard's word — the step after this one, in a sequence somebody else set — and
  // there is no sequence here: a driver opens the rail from wherever he happens to be. "Now" was
  // worse, because it names a time and not a piece of work, and because on a handset the gloss
  // under a label is hidden (see the 759px block in roadrunner-mobile.css), so the one word is
  // all a man ever sees. So the door says what it does, in the words he would use, and the gloss
  // on a laptop says the rest. The address, the room and every line on it are unchanged.
  { key: 'digestion', label: 'needs you', gloss: 'what to do first', to: '/roadrunner/digestion', Mark: WayMark },
  // ── "THE RULES" AND "YOUR SAY" LEFT THE RAIL ────────────────────────────────
  // They were the book explaining itself, and a working rail does not carry a product's own
  // terms any more than a dashboard carries its manual. Both pages still stand — the terms at
  // /RoadrunnerTerms, the drivers' page at /roadrunner/what-it-costs — and both are linked
  // from the foot of the yard, which is the page a stranger is sent. Nothing is orphaned.
];