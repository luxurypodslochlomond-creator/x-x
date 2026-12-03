import useRecordImage from '@/components/climate/useRecordImage';

// ── THE WIRE WEARS THE ENTRY'S OWN PHOTOGRAPH, AND NOTHING ELSE FROM HERE ──────
// This hook used to fall back to the record's subject mark itself, which meant the picture
// decision was made in two places and the drawing a hand had made about an entry could never
// win: the mark was chosen before anybody asked whether somebody had drawn the story.
//
// So this now answers one question only — does this entry have a photograph of its own? —
// and NewsPlate makes the whole decision in the open: photograph, then the drawing made about
// this entry, then the subject's mark. A borrowed picture is still never printed here: the
// record stopped dressing a story in a photograph of somewhere else.
export default function useWireImage(entry) {
  const record = useRecordImage(entry, { entryOnly: true, noDrawing: true });
  return record?.src ? record : null;
}