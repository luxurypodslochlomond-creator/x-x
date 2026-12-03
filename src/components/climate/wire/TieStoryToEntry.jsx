import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';

// The keeper's hand on the thread: find the entry a story is about by its own title, and say
// so. The entry is resolved on the server, so a browser cannot thread a story onto a draft.
export default function TieStoryToEntry({ storyId, current, onTied }) {
  const [q, setQ] = useState('');
  const [results, setResults] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const search = async (value) => {
    setQ(value);
    setError('');
    if (value.trim().length < 2) { setResults(null); return; }
    const res = await base44.functions.invoke('climateWireLink', { action: 'search', q: value });
    setResults(res?.data?.items || []);
  };

  const tie = async (entryId) => {
    setBusy(true);
    setError('');
    try {
      const res = await base44.functions.invoke('climateWireLink', {
        action: 'link',
        story_id: storyId,
        entry_id: entryId,
      });
      if (res?.data?.error) { setError(res.data.error); return; }
      onTied?.(res.data);
      setResults(null);
      setQ('');
    } catch (e) {
      setError(e?.message || 'That did not go through.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mt-3">
      <div className="flex flex-wrap items-center gap-2">
        <input
          value={q}
          onChange={(e) => search(e.target.value)}
          placeholder="Find the entry this story is about…"
          className="min-w-0 flex-1 border border-record-ink/30 bg-transparent px-2.5 py-1.5 font-record-ui text-[12px] text-record-ink outline-none focus:border-record-ink"
        />
        {current && (
          <button
            type="button"
            onClick={() => tie('')}
            disabled={busy}
            className="font-record-ui text-[10px] font-black uppercase tracking-[0.14em] text-record-red underline decoration-record-red/40 underline-offset-4 disabled:opacity-50"
          >
            Untie
          </button>
        )}
      </div>

      {results && results.length === 0 && (
        <p className="mt-2 font-record-ui text-[11px] text-record-ink/60">Nothing on the record matches that.</p>
      )}

      {results && results.length > 0 && (
        <ul className="mt-2 border-t border-record-ink/15">
          {results.map((entry) => (
            <li key={entry.id} className="border-b border-record-ink/10">
              <button
                type="button"
                disabled={busy}
                onClick={() => tie(entry.id)}
                className="w-full py-2 text-left disabled:opacity-50"
              >
                <span className="font-record-ui text-[10px] font-black uppercase tracking-[0.14em] text-record-ink/55">
                  {entry.type === 'climate_crisis' ? 'Crisis' : entry.type === 'action' ? 'Action' : 'Solution'}
                </span>
                <span className="ml-2 text-[13px] text-record-ink" style={{ fontFamily: 'var(--font-record-reading)' }}>
                  {entry.title}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {error && <p className="mt-2 font-record-ui text-[11px] text-record-red">{error}</p>}
    </div>
  );
}