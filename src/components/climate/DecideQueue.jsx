import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { RefreshCw } from 'lucide-react';
import DecisionCard from '@/components/climate/DecisionCard';
import NameOnTheRecord from '@/components/climate/NameOnTheRecord';
import useKeeperMobile from '@/components/climate/keeper/useKeeperMobile';
import HeldDecisions from '@/components/climate/keeper/HeldDecisions';

// What is waiting for a decision, and nothing else. Saying yes puts the entry on the record
// and seals it in the same breath; saying not-yet holds it without calling it a rejection.
// Both carry her name into the audit trail, so "who allowed this" is a row rather than a shrug.
export default function DecideQueue({ onChange, plain = false }) {
  const compact = useKeeperMobile() && plain;
  const RecordNote = compact ? 'details' : React.Fragment;
  const [state, setState] = useState('checking');
  const [items, setItems] = useState([]);
  const [held, setHeld] = useState([]);
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(null);
  const [said, setSaid] = useState('');
  const [needsAttention, setNeedsAttention] = useState(false);
  const actionInFlight = useRef(false);
  const loadVersion = useRef(0);
  const multiplePages = useRef(false);
  const [nextCursors, setNextCursors] = useState(null);
  const [moreBusy, setMoreBusy] = useState(false);
  // One entry at a time, with the rest behind one line. Twenty-two open cards is a scroll a
  // keeper has to survive before she can start; one card and a count is a job she can finish.
  const [all, setAll] = useState(false);
  // What was already waiting on the last look. Anything that was not is something that has
  // just arrived, and it belongs at the front of the queue rather than at the bottom.
  const seen = useRef(null);

  const mark = (waiting) => {
    const before = seen.current;
    seen.current = new Set(waiting.map((w) => `${w.type}-${w.id}`));
    if (!before) return waiting;
    const fresh = waiting.filter((w) => !before.has(`${w.type}-${w.id}`));
    if (!fresh.length) return waiting;
    const keys = new Set(fresh.map((w) => `${w.type}-${w.id}`));
    return [
      ...fresh.reverse().map((w) => ({ ...w, fresh: true })),
      ...waiting.filter((w) => !keys.has(`${w.type}-${w.id}`)),
    ];
  };

  const load = useCallback(async (quiet = false, cursors = null) => {
    if (actionInFlight.current || (quiet && multiplePages.current)) return;
    const version = ++loadVersion.current;
    if (cursors) { setMoreBusy(true); multiplePages.current = true; }
    else if (!quiet) { setState('checking'); multiplePages.current = false; }
    try {
      const res = await base44.functions.invoke('climateKeeperRoom', { action: 'queue', ...(cursors ? { cursors } : {}) });
      if (version !== loadVersion.current || actionInFlight.current) return;
      if (res.data?.error || !Array.isArray(res.data?.waiting)) throw new Error('Queue unavailable');
      const merge = (previous, incoming) => [...new Map([...previous, ...incoming].map((entry) => [`${entry.type}-${entry.id}`, entry])).values()];
      setItems((previous) => cursors ? merge(previous, res.data.waiting) : mark(res.data.waiting));
      setHeld((previous) => cursors ? merge(previous, res.data.held || []) : res.data.held || []);
      setNextCursors(res.data.has_more ? res.data.next_cursors : null);
      setName(res.data.name || '');
      setState('ready');
    } catch (e) {
      if (version !== loadVersion.current) return;
      if (cursors || quiet) {
        setNeedsAttention(true);
        setSaid(e?.response?.data?.error || 'The queue could not be refreshed. The entries shown are from the previous successful load.');
      } else setState('error');
    } finally {
      if (cursors) setMoreBusy(false);
    }
  }, []);

  // ── THE QUEUE KEEPS UP ON ITS OWN ──────────────────────────────────────────
  // Brian, 28 November, the night before the workshop: "as custodian/keeper is it coolasfuck
  // to make sure can publish in almost real time". It was not. The queue was read once when
  // the page opened and never again, so a drawing sent in during the hour sat unseen until
  // somebody reloaded the whole page — and inside the room the "look again" control is
  // folded away, so the one person who needed it could not find it.
  //
  // It now looks again every twenty seconds while the page is on the glass, and the moment
  // a keeper comes back to the tab. Nothing is fetched for a phone that has been put down.
  useEffect(() => {
    load();
    const look = () => { if (document.visibilityState === 'visible') load(true); };
    const timer = setInterval(look, 20000);
    document.addEventListener('visibilitychange', look);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', look);
    };
  }, [load]);

  const decide = async (item, decision) => {
    if (actionInFlight.current) return;
    actionInFlight.current = true;
    loadVersion.current += 1;
    setBusy(item.id);
    setSaid('');
    setNeedsAttention(false);
    try {
      const { data } = await base44.functions.invoke('climateKeeperRoom', {
        action: 'decide', type: item.type, id: item.id, decision,
      });
      if (data?.success !== true) throw new Error(data?.error || 'The decision was not confirmed.');
      if (decision === 'publish' || data.recorded) {
        setItems((prev) => prev.filter((entry) => !(entry.id === item.id && entry.type === item.type)));
        setHeld((prev) => {
          const others = prev.filter((entry) => !(entry.id === item.id && entry.type === item.type));
          return decision === 'hold' ? [...others, { ...item, held_when: data.decided_at }] : others;
        });
      }
      onChange?.();
      const result = decision === 'publish'
        ? data.sealed ? 'On the record, and sealed.' : 'On the record.'
        : data.recorded ? 'Moved to Held for later below.' : 'Kept unpublished, but its held-for-later status was not recorded.';
      const warnings = Array.isArray(data.warnings) ? data.warnings : [];
      setNeedsAttention(warnings.length > 0);
      setSaid([result, ...warnings].join(' '));
    } catch (error) {
      setNeedsAttention(true);
      setSaid(error?.response?.data?.error || 'The result could not be confirmed. Refresh before trying the decision again.');
    } finally {
      actionInFlight.current = false;
      setBusy(null);
    }
  };

  if (state === 'checking') {
    return (
      <div className="flex items-center gap-2 py-10">
        <div
          className="w-5 h-5 rounded-full animate-spin"
          style={{ border: '2px solid rgba(20,18,16,0.15)', borderTopColor: '#b3261e' }}
        />
        <span className="text-[11px] font-mono uppercase tracking-widest text-[#5a5246]">Looking at the record</span>
      </div>
    );
  }

  if (state === 'error') {
    return (
      <div className="border-2 border-[#b3261e] bg-[#b3261e]/5 p-4">
        <p className="text-[12px] font-mono leading-relaxed text-[#141210]">
          The queue could not be opened just now. Nothing is lost — the entries are still waiting.
        </p>
        <button onClick={() => load()} className="mt-3 flex items-center gap-2 text-[11px] font-black font-mono uppercase text-[#b3261e]">
          <RefreshCw className="w-3.5 h-3.5" /> Try again
        </button>
      </div>
    );
  }

  return (
    <>
      {/* Inside the keeper's room the room has already said how many are waiting and already
          offers a count, so saying it twice makes the page feel like more work than it is. */}
      {!plain && (
        <div className="flex items-center justify-between gap-3 mb-4">
          <p className="text-[12.5px] text-[#6b5f4f]" style={{ fontFamily: 'var(--font-reading)' }}>
            {items.length === 0 ? 'Nothing is waiting' : `${items.length} waiting`}
            {name ? ` · ${name}` : ''}
          </p>
          <button
            onClick={() => load()}
            className="flex min-h-[36px] items-center gap-1.5 text-[12px] text-[#5a5246] hover:text-[#b3261e] transition-colors"
            style={{ fontFamily: 'var(--font-reading)' }}
          >
            <RefreshCw className="w-3.5 h-3.5" /> Look again
          </button>
        </div>
      )}

      {said && (
        <p role={needsAttention ? 'alert' : 'status'} aria-live="polite" className={`mb-3 border-l-4 px-3 py-2 text-sm ${needsAttention ? 'border-record-red bg-record-red/5 text-record-red' : 'border-record-botanical bg-record-botanical/5 text-record-ink'}`}>
          {said}
        </p>
      )}

      {items.length === 0 ? (
        <div className="room-empty border-2 border-[#141210] bg-[#efe7d6] px-4 py-8 text-center">
          <p className="font-black uppercase text-[#141210]" style={{ fontFamily: 'var(--font-display)', fontSize: '18px' }}>
            {nextCursors ? 'No new entries in this batch' : 'No new entries waiting'}
          </p>
          <p className="text-[11.5px] font-mono leading-relaxed text-[#5a5246] mt-2">
            {held.length ? 'The entries held for later are below. You can reopen them when ready.' : 'No entries were returned by the latest queue check.'}
          </p>
        </div>
      ) : (
        <>
          {(all ? items : items.slice(0, 1)).map((item, i) => (
            <DecisionCard
              key={`${item.type}-${item.id}`}
              item={item}
              onDecide={decide}
              busy={busy !== null}
              first={i === 0}
              compact={compact}
            />
          ))}

          {items.length > 1 && (
            <div className="room-queue-more flex items-center justify-between gap-3 border border-[#141210]/20 bg-[#f7f1e5] px-3 py-2.5">
              <p className="text-[12.5px] leading-snug text-[#5a5246]" style={{ fontFamily: 'var(--font-reading)' }}>
                {all
                  ? `${items.length} waiting`
                  : compact ? `${items.length - 1} more` : `${items.length - 1} more waiting after this one`}
              </p>
              <button
                onClick={() => setAll((v) => !v)}
                className="min-h-[36px] text-[12px] font-semibold text-[#b3261e] underline decoration-2 underline-offset-2"
                style={{ fontFamily: 'var(--font-reading)' }}
              >
                {all ? 'one at a time' : 'see all'}
              </button>
            </div>
          )}
        </>
      )}

      {nextCursors && <button type="button" disabled={moreBusy || busy !== null} onClick={() => load(false, nextCursors)} className="mt-4 min-h-11 border-b-2 border-record-red text-sm font-semibold text-record-ink disabled:opacity-50">{moreBusy ? 'Loading more entries…' : 'Load more entries'}</button>}
      <HeldDecisions items={held} busy={busy !== null} onDecide={decide} compact={compact} />
      <NameOnTheRecord compact={compact} />

      <RecordNote {...(compact ? { className: 'room-details mt-4' } : {})}>
        {compact && <summary>Decisions and seals</summary>}
        <p className="mt-5 text-[12.5px] leading-[1.7] text-[#5a5246]" style={{ fontFamily: 'var(--font-reading)' }}>
          Every yes and every not-yet is written down with your name and the time, so a reader who asks who decided
          can be answered. Nothing expires: anything you hold stays exactly where it is.{' '}
          <Link to="/ClimateSeals" className="underline decoration-2 underline-offset-2 hover:text-[#b3261e]">See the seals</Link>
        </p>
      </RecordNote>
    </>
  );
}