import React from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import MapSignalMark from '@/components/climate/MapSignalMark';
import MapEntrySources from '@/components/climate/map/MapEntrySources';
import MapPlaceEntries from '@/components/climate/map/MapPlaceEntries';
import MapEntryConnections from '@/components/climate/map/MapEntryConnections';
import EntryPictures from '@/components/climate/EntryPictures';
import SignedBy from '@/components/climate/SignedBy';

const labels = { crisis: 'Climate crisis', solution: 'Solution', action: 'Action', wire: 'The Wire', cartoon: 'Drawing' };
export default function MapEntryDetail({ entry, entries, here, onPick, onClose, category }) {
  const href = entry.type === 'wire' ? `/ClimateWireEntry/${entry.entryId}`
    : entry.type === 'cartoon' ? `/ClimateCartoons?drawing=${encodeURIComponent(entry.entryId)}`
      : `/ClimateDetail/${entry.type === 'crisis' ? 'climate_crisis' : entry.type}/${entry.entryId}`;
  return (
    <div className="record-map-picked">
      <header className="sticky top-0 z-10 flex items-center gap-2 bg-record-paper">
        <MapSignalMark kind={entry.type} />
        <span className="record-meta text-record-muted">{labels[entry.type]}</span>
        <button type="button" onClick={onClose} aria-label="Close entry details" className="ml-auto grid h-11 w-11 shrink-0 place-items-center"><X size={18} /></button>
      </header>
      {(entry.country || entry.region) && <p className="record-meta mt-1 text-record-muted">{entry.type === 'cartoon' ? `Drawn in ${entry.country || entry.region}` : entry.country || entry.region}</p>}
      <h2 className="mt-2 text-xl leading-snug text-record-ink">{entry.title}</h2>
      {entry.summary && <p className="mt-3 text-sm leading-relaxed text-record-ink">{entry.summary}</p>}
      <div className="mt-3">
        {entry.type !== 'cartoon' ? <EntryPictures entry={entry} compact /> : entry.display_image_url && <Link to={href} state={{ recordReturn: 'map' }} className="block bg-record-bone">
          <img src={entry.display_image_url} alt={entry.title || `Drawing by ${entry.artist_name}`} loading="lazy" className="mx-auto block max-h-[42vh] w-auto max-w-full object-contain" />
        </Link>}
      </div>
      {entry.source_date && <p className="mt-3 text-sm text-record-muted">Source date · {entry.source_date}</p>}
      <div className="mt-4"><MapEntrySources entry={entry} /></div>
      {entry.type !== 'cartoon' && <SignedBy name={entry.editor} />}
      <MapEntryConnections entry={entry} entries={entries} onPick={onPick} />
      <Link to={href} state={{ recordReturn: 'map' }} className="record-map-open">{entry.type === 'cartoon' ? 'Open this drawing →' : 'Open the full entry →'}</Link>
      {entry.category && <p className="record-meta mt-3 text-record-muted">{category(entry.category)}</p>}
      <MapPlaceEntries entries={here} picked={entry} onPick={onPick} />
    </div>
  );
}