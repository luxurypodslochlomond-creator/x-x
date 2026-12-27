import React from 'react';
import MapSignalMark from '@/components/climate/MapSignalMark';

// A shared place is not a relationship. Only the record's explicit joins appear here.
export default function MapEntryConnections({ entry, entries, onPick }) {
  const targetId = entry.type === 'cartoon' ? entry.crisis_id : entry.type === 'wire' ? entry.about_entry_id : null;
  const target = targetId ? entries.find(row => row.entryId === targetId) : null;
  const stories = entries.filter(row => row.type === 'wire' && row.about_entry_id === entry.entryId);
  if (!target && !stories.length) return null;
  const connections = [...(target ? [{ row: target, label: entry.type === 'cartoon' ? 'Drawn about' : 'Reports on' }] : []), ...stories.map(row => ({ row, label: 'Reported on the Wire' }))];
  return (
    <section aria-label="Explicit connections on the record" className="mt-4 border-t border-record-ink/25 pt-2">
      {connections.map(({ row, label }) => (
        <button key={row.id} type="button" onClick={() => onPick(row)} className="flex min-h-11 w-full items-start gap-2 py-3 text-left text-sm">
          <MapSignalMark kind={row.type} className="mt-1 shrink-0" />
          <span><span className="block text-xs text-record-muted">{label}</span><span className="font-bold text-record-ink">{row.title} →</span></span>
        </button>
      ))}
    </section>
  );
}