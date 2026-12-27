import React from 'react';
import MapFigures from '@/components/climate/map/MapFigures';
import MapSignalMark from '@/components/climate/MapSignalMark';

export default function MapCoverage({ unplaced, figures, loading, isError, onPick }) {
  return (
    <details className="record-map-fold">
      <summary>Map coverage{!loading && !isError ? ` · ${unplaced.length} without a map point` : ''}</summary>
      <MapFigures figures={figures} loading={loading} isError={isError} />
      {!loading && !isError && unplaced.length > 0 && <div className="record-map-offplate">
        <p className="py-3 text-sm leading-relaxed text-record-muted">These entries stay on the record. Broad or missing locations are not turned into guessed points.</p>
        {unplaced.map(entry => <button type="button" key={entry.id} onClick={() => onPick(entry)}>
          <MapSignalMark kind={entry.type} className="mt-1 shrink-0" />
          <span className="text-sm font-bold">{entry.title}<small>{entry.country || entry.region || 'No place stated'}</small></span>
        </button>)}
      </div>}
    </details>
  );
}