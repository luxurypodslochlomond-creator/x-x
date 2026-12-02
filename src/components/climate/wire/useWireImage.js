import useRecordImage from '@/components/climate/useRecordImage';
import { CATEGORY_IMAGE } from '@/components/climate/categoryImages';

// ── THE WIRE WEARS A PICTURE, BUT NEVER A FALSE ONE ────────────────────────────
// Brian, 3 December: "does the wire not have images coolasfuck too bro?" It was built to
// carry them — a lead plate, thumbnails, a credit line — and nineteen of its twenty entries
// simply had none, so the diary read plainer than the shelf it belongs to.
//
// The answer is not a stock photograph, which this record stopped printing because a picture
// of somewhere else reads as evidence of the story it sits on. A wire entry wears, in this
// order: its own photograph; a drawing a hand actually made about it; and then the record's
// own mark for the subject it is FILED UNDER, credited as an illustration in the line beneath
// it. An entry filed under nothing wears nothing — an unfiled story gets no decoration to
// make the page look even, because a page that looks even is not the same as a page that is
// true.
export default function useWireImage(entry) {
  const record = useRecordImage(entry, { entryOnly: true });
  if (record?.src) return record;

  const subject = String(entry?.category || '').trim();
  if (!subject) return null;

  return {
    src: CATEGORY_IMAGE(subject),
    credit: 'Illustration · the record’s mark for this subject',
    borrowed: true,
    label: 'Illustration',
  };
}