import React from 'react';
import useEntryPictures from '@/components/climate/useEntryPictures';
import EntryPictureRail from '@/components/climate/EntryPictureRail';
import EntryGoalReadings from '@/components/climate/cartoons/EntryGoalReadings';

export default function EntryPictures({ entry, fallback = null, compact = false }) {
  const { pictures, drawings, isPending, isError, refetch, hasNextPage, fetchNextPage, isFetchingNextPage, isFetchNextPageError } = useEntryPictures(entry);
  if (!pictures.length && !isPending && !isError) return fallback;
  return (
    <div className="min-w-0 border-y border-record-ink/20 bg-record-paper text-record-ink">
      {pictures.length > 0 && <EntryPictureRail key={entry.entryId || entry.id} pictures={pictures} hasMore={hasNextPage} />}
      {isPending && <p role="status" className="px-3 py-4 text-sm text-record-muted">Loading images connected to this entry…</p>}
      {(isError || isFetchNextPageError) && <div role="alert" className="px-3 py-3 text-sm">
        <p>The drawings could not be loaded. That does not mean none are attached.</p>
        <button type="button" onClick={() => isFetchNextPageError ? fetchNextPage() : refetch()} className="min-h-11 font-bold text-record-red underline">Try again</button>
      </div>}
      {hasNextPage && !isFetchNextPageError && <button type="button" disabled={isFetchingNextPage} onClick={() => fetchNextPage()} className="min-h-11 px-3 py-2 text-sm font-bold text-record-red underline">
        {isFetchingNextPage ? 'Loading more drawings…' : 'Load more drawings'}
      </button>}
      {!compact && drawings.length > 0 && <details className="border-t border-record-ink/20 px-3 pb-3">
        <summary className="cursor-pointer py-3 text-sm font-bold">Goals linked through these drawings</summary>
        <EntryGoalReadings drawings={drawings} />
      </details>}
    </div>
  );
}