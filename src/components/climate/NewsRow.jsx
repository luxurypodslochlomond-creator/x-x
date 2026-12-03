import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import NewsKindStamp from '@/components/climate/NewsKindStamp';
import NewsEntryStanding from '@/components/climate/NewsEntryStanding';
import ShareCardButton from '@/components/climate/ShareCardButton';
import useWireImage from '@/components/climate/wire/useWireImage';
import NewsPlate from '@/components/climate/wire/NewsPlate';
import SubjectMark from '@/components/climate/SubjectMark';
import { useDrawingsForEntry } from '@/components/climate/cartoons/useDrawingForEntry';
// The subject an entry is filed under is the one thing it shares with the record's own
// entries, so it is printed as a door rather than kept as a tag: a reader can leave the
// diary here and land among the solutions and crises about the same thing. No subject
// named, no door — nothing is guessed onto a story.
const subjectHref = (entry) => entry.category
  ? `/ClimateSearch?q=${encodeURIComponent(String(entry.category).replaceAll('_', ' '))}`
  : null;
export default function NewsRow({ entry }) {
  const to = `/ClimateWireEntry/${entry.id}`;
  const photo = useWireImage(entry);
  // The drawings a hand made about this story, where a keeper has tied any. A row shows the
  // first and says how many there are, so a crisis thirty hands answered never reads as a
  // crisis one hand answered.
  const drawings = useDrawingsForEntry(entry.id);
  const subject = String(entry.category || '').trim();
  // ── A ROW PRINTS A PICTURE WHERE THERE IS ONE, AND NO FRAME WHERE THERE IS NOT ──
  // Brian, 3 December: "why does wire feel broken to me?" A row with no picture used to
  // print an empty plate anyway, and the plate was a grid cell — so on a desktop the mark
  // sat beside the words in a column of its own and the whole ledger read as a page whose
  // images had failed. A ledger has no obligation to hold a picture; it has an obligation
  // not to look like something is missing. So the frame is gone where there is nothing to
  // put in it, and the subject's own mark stands small in the entry's own line instead.
  const hasPicture = !!(photo?.src || drawings.length);
  return <article className="news-row" data-kind={entry.kind} data-has-image={hasPicture} data-record-layout="compact">
    {hasPicture && <NewsPlate entry={entry} to={to} photo={photo} drawings={drawings} />}
    <div className="news-row-copy">
      <div className="news-row-meta">{!hasPicture && <span className="news-row-mark"><SubjectMark subject={subject || 'other'} size={20} /></span>}<NewsKindStamp kind={entry.kind} /><span className="news-row-when">{entry.when_label || entry.when_date || 'Undated'}</span></div>
      <h3 className="news-row-heading"><Link to={to}>{entry.headline}</Link></h3>
      <p className="news-row-excerpt">{entry.what_changed}</p>
      <NewsEntryStanding entry={entry} className="news-row-source" />
      {subject && <p className="news-row-subject"><Link to={subjectHref(entry)}>Filed under {subject.replaceAll('_', ' ')} · the record’s entries on it →</Link></p>}
    </div>
    <div className="news-row-actions"><Link to={to} className="news-read">Read <ArrowUpRight size={16} /></Link><ShareCardButton entry={entry} compact previewFirst includeMessage windowTitle="Share this entry" /></div>
  </article>;
}