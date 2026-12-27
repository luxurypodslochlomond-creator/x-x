import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';

// ── THE OTHER END OF THE GOAL ────────────────────────────────────────────────
// Brian, 27 December: "goals colour right and connected coolasfuck". A goal panel could show
// every drawing the record has read onto it and still leave a reader nowhere to go: the
// drawings answered entries, and the entries were not named on the panel.
//
// So each goal now prints what the record actually has on it — the solutions, crises and
// actions its drawings answer. Nothing here is a new claim: the link is the join a keeper
// already made between a drawing and an entry, read back the other way.
//
// The entries are fetched by id from the two tables that hold them, published only, so a
// draft can never surface through a goal. If nothing comes back the block prints nothing:
// a goal with drawings but no entries reads as a goal with drawings, which is the truth.
const KIND_WORD = { solution: 'Solution', climate_crisis: 'Crisis', action: 'Action' };

export default function GoalEntries({ drawings = [] }) {
  const ids = [...new Set(drawings.map((drawing) => drawing.crisis_id).filter(Boolean))];
  const key = ids.join(',');
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    if (!ids.length) { setEntries([]); return undefined; }
    let live = true;
    Promise.all([
      base44.entities.ClimateSolution.filter({ id: { $in: ids }, status: 'published' }, { limit: 50 }),
      base44.entities.ClimateAction.filter({ id: { $in: ids }, status: 'published' }, { limit: 50 }),
    ])
      .then(([solutions, actions]) => {
        if (!live) return;
        const rows = [
          ...((solutions.items || []).map((entry) => ({
            id: entry.id,
            type: entry.entry_type === 'climate_crisis' ? 'climate_crisis' : 'solution',
            title: entry.title,
          }))),
          ...((actions.items || []).map((entry) => ({
            id: entry.id,
            type: 'action',
            title: entry.title,
          }))),
        ];
        setEntries(rows);
      })
      .catch(() => { if (live) setEntries([]); });
    return () => { live = false; };
  }, [key]);

  if (!entries.length) return null;

  return (
    <section className="mt-5 border-t-2 border-record-ink pt-3">
      <p className="font-record-ui text-[11px] font-extrabold uppercase tracking-[0.18em] text-record-ink/70">
        What the record has on this goal · {entries.length}
      </p>
      <ul className="mt-2.5 flex flex-col gap-2">
        {entries.map((entry) => (
          <li key={entry.id}>
            <Link
              to={`/ClimateDetail/${entry.type}/${entry.id}`}
              className="group flex items-baseline gap-2 text-record-ink"
            >
              <span className="shrink-0 font-record-ui text-[10px] font-extrabold uppercase tracking-[0.16em] text-record-red">
                {KIND_WORD[entry.type] || 'Entry'}
              </span>
              <span className="text-[13.5px] leading-snug underline decoration-record-ink/25 underline-offset-2 group-hover:decoration-record-red">
                {entry.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}