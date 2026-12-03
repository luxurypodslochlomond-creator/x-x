import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import ShareCardButton from '@/components/climate/ShareCardButton';
import ArtworkShareButton from '@/components/climate/ArtworkShareButton';
import NewsKindStamp from '@/components/climate/NewsKindStamp';
import NewsEntryStanding from '@/components/climate/NewsEntryStanding';
import useWireImage from '@/components/climate/wire/useWireImage';
import NewsMarkPlate from '@/components/climate/wire/NewsMarkPlate';
import { recordAddress } from '@/components/climate/recordAddress';
export default function NewsLead({ entry }) {
  const to = `/ClimateWireEntry/${entry.id}`;
  const image = useWireImage(entry);
  const subject = String(entry.category || '').trim();
  return <article className="news-lead" data-kind={entry.kind} data-has-image={!!image?.src} data-record-layout="compact">
    <div className="news-lead-kicker"><NewsKindStamp kind={entry.kind} /><span className="news-lead-when">{entry.when_label || entry.when_date || 'Date not recorded'}</span></div>
    {image?.src ? <figure><Link to={to} className="news-lead-plate" aria-label={`Read ${entry.headline}`}><img src={image.src} alt={image.borrowed ? '' : entry.headline} loading="eager" decoding="async" onError={image.onError} /></Link>{image.credit && <figcaption className="news-credit">{image.credit}</figcaption>}</figure> : <NewsMarkPlate entry={entry} lead />}
    <div className="news-lead-copy">
      <h2 className="news-lead-heading"><Link to={to}>{entry.headline}</Link></h2>
      <p className="news-lead-standfirst">{entry.what_changed}</p>
      {entry.replicable && <div className="news-lead-use"><h3>What others can use</h3><p>{entry.replicable}</p></div>}
      <NewsEntryStanding entry={entry} className="news-lead-meta" />
      {subject && <p className="news-lead-subject"><Link to={`/ClimateSearch?q=${encodeURIComponent(subject.replaceAll('_', ' '))}`}>Filed under {subject.replaceAll('_', ' ')} · the record’s entries on it →</Link></p>}
      {!entry.image_url && entry.image_credit && <p className="news-credit">Picture credited, not held here · {entry.image_credit}</p>}
      <div className="news-lead-actions"><Link to={to} className="news-read">Full account <ArrowUpRight size={17} /></Link><ShareCardButton entry={entry} compact previewFirst includeMessage windowTitle="Share this entry" />{entry.image_url && <ArtworkShareButton id={entry.id} imageUrl={entry.image_url} title={entry.headline} credit={entry.image_credit} source={entry.source_name} link={recordAddress(to)} />}</div>
    </div>
  </article>;
}