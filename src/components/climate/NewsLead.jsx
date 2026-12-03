import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import ShareCardButton from '@/components/climate/ShareCardButton';
import ArtworkShareButton from '@/components/climate/ArtworkShareButton';
import NewsKindStamp from '@/components/climate/NewsKindStamp';
import NewsEntryStanding from '@/components/climate/NewsEntryStanding';
import useWireImage from '@/components/climate/wire/useWireImage';
import recordKindOf from '@/components/climate/recordKinds';
import NewsPlate from '@/components/climate/wire/NewsPlate';
import SubjectMark from '@/components/climate/SubjectMark';
import { useWireDrawings } from '@/components/climate/wire/WireMediaProvider';
import { recordAddress } from '@/components/climate/recordAddress';
export default function NewsLead({ entry }) {
  const to = `/ClimateWireEntry/${entry.id}`;
  const photo = useWireImage(entry);
  const drawings = useWireDrawings(entry.id);
  const subject = String(entry.category || '').trim();
  return <article className="news-lead" data-kind={entry.kind} data-record-kind={recordKindOf(entry.kind)} data-has-image={!!(photo?.src || drawings.length)} data-record-layout="compact">
    {/* The subject's own mark rides in the kicker, at the size a printed mark is. It is the
        whole picture a text story carries, and it belongs beside the date rather than in a
        frame of its own. */}
    <div className="news-lead-kicker">{subject && <span className="news-lead-mark"><SubjectMark subject={subject} size={22} /></span>}<NewsKindStamp kind={entry.kind} withMark /><span className="news-lead-when">{entry.when_label || entry.when_date || 'Date not recorded'}</span></div>
    <NewsPlate entry={entry} to={to} photo={photo} drawings={drawings} lead />
    <div className="news-lead-copy">
      <h2 className="news-lead-heading"><Link to={to}>{entry.headline}</Link></h2>
      <p className="news-lead-standfirst">{entry.what_changed}</p>
      {entry.replicable && <div className="news-lead-use"><h3>What others can use</h3><p>{entry.replicable}</p></div>}
      <NewsEntryStanding entry={entry} className="news-lead-meta" />
      {subject && <p className="news-lead-subject"><Link to={`/ClimateSearch?q=${encodeURIComponent(subject.replaceAll('_', ' '))}`}>Filed under {subject.replaceAll('_', ' ')} · the record’s entries on it →</Link></p>}
      {!photo?.src && !entry.image_url && entry.image_credit && <p className="news-credit">Picture credited, not held here · {entry.image_credit}</p>}
      <div className="news-lead-actions"><Link to={to} className="news-read">Full account <ArrowUpRight size={17} /></Link><ShareCardButton entry={entry} compact previewFirst includeMessage windowTitle="Share this entry" />{entry.image_url && <ArtworkShareButton id={entry.id} imageUrl={entry.image_url} title={entry.headline} credit={entry.image_credit} source={entry.source_name} link={recordAddress(to)} />}</div>
    </div>
  </article>;
}