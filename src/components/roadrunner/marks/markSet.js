import {
  RoadMark,
  LoadMark,
  TrailerMark,
  UnitMark,
  GateMark,
  ClockMark,
  PaperMark,
  ClipMark,
  LockMark,
} from '@/components/roadrunner/RoadrunnerMarks';

// ── A RUN CAN WEAR A MARK OF HIS CHOOSING ──────────────────────────────────────
// Brian, twice now: "custom coolasfuck symbols and marks". The product has twenty-odd marks
// and every one of them was assigned by me — a door wears this, a button wears that. That is
// a house style, not a man's own. A haulier marks his kit: a crane on the side of a wagon, a
// name on a trailer, a sticker on the dash. So a run can wear one of the marks already cut for
// this book, and he picks it. Nothing new is drawn here — the whole point is that the grammar
// is the book's and the choice is his.
//
// Nine, because a man with forty on the back cannot say which is which at a glance, and nine
// fits a thumb on one screen without scrolling.
export const RUN_MARKS = [
  { key: 'road', word: 'the road', Mark: RoadMark },
  { key: 'load', word: 'a load', Mark: LoadMark },
  { key: 'trailer', word: 'a trailer', Mark: TrailerMark },
  { key: 'unit', word: 'a motor', Mark: UnitMark },
  { key: 'gate', word: 'a gate', Mark: GateMark },
  { key: 'clock', word: 'a wait', Mark: ClockMark },
  { key: 'papers', word: 'the papers', Mark: PaperMark },
  { key: 'clip', word: 'a clip', Mark: ClipMark },
  { key: 'lock', word: 'a lock', Mark: LockMark },
];

export const markOf = (key) => RUN_MARKS.find((mark) => mark.key === key) || null;