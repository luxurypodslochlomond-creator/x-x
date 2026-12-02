import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import NewsKindStamp from '@/components/climate/NewsKindStamp';
import NewsEntryStanding from '@/components/climate/NewsEntryStanding';
import ShareCardButton from '@/components/climate/ShareCardButton';
import useWireImage from '@/components/climate/wire/useWireImage';
export default function NewsRow({ entry }) {
  const to = `/ClimateWireEntry/${entry.id}`;
  const image = useWireImage(entry);
  return <article className="news-row" data-kind={entry.kind} data-has-image={!!image?.src} data-record-layout="compact">
    {image?.src && <figure><Link to={to} className="news-row-thumb" aria-label={`Read ${entry.headline}`}><img src={image.src} alt={image.borrowed ? '' : entry.headline} loading="lazy" decoding="async" onError={image.onError} /></Link>{image.credit && <figcaption className="news-credit">{image.credit}</figcaption>}</figure>}
    <div className="news-row-copy">
      <div className="news-row-meta"><NewsKindStamp kind={entry.kind} /><span className="news-row-when">{entry.when_label || entry.when_date || 'Undated'}</span></div>
      <h3 className="news-row-heading"><Link to={to}>{entry.headline}</Link></h3>
      <p className="news-row-excerpt">{entry.what_changed}</p>
      <NewsEntryStanding entry={entry} className="news-row-source" />
    </div>
    <div className="news-row-actions"><Link to={to} className="news-read">Read <ArrowUpRight size={16} /></Link><ShareCardButton entry={entry} compact previewFirst includeMessage windowTitle="Share this entry" /></div>
  </article>;
}