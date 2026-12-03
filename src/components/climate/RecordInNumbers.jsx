import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';

// ── WHAT IS ACTUALLY ON THE RECORD, TODAY ────────────────────────────────────
// A reader whose job is to decide whether to believe this asks "how much is there?"
// before anything else. The answer has to be the real count, read from the record
// itself, or it is a brochure. Nothing here is typed by hand and nothing is rounded up.
const mono = { fontFamily: 'var(--font-mono, ui-monospace, monospace)' };
const reading = { fontFamily: 'var(--font-reading)' };

export default function RecordInNumbers() {
  const [counts, setCounts] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const [solutions, crises, actions, wire, drawings] = await Promise.all([
        base44.entities.ClimateSolution.count({ status: 'published', entry_type: 'solution' }),
        base44.entities.ClimateSolution.count({ status: 'published', entry_type: 'climate_crisis' }),
        base44.entities.ClimateAction.count({ status: 'published' }),
        base44.entities.ClimateNews.count({ status: 'published' }),
        base44.entities.ClimateCartoon.count({ status: 'published' }),
      ]);
      if (!cancelled) setCounts({ solutions, crises, actions, wire, drawings });
    };
    load().catch(() => {});
    return () => { cancelled = true; };
  }, []);

  if (!counts) return null;

  const figures = [
    { value: counts.crises, label: 'crises' },
    { value: counts.solutions, label: 'solutions' },
    { value: counts.actions, label: 'actions' },
    { value: counts.wire, label: 'on the wire' },
    { value: counts.drawings, label: 'drawings' },
  ];

  return (
    <section className="mb-10" style={{ borderTop: '2px solid #1a1612', borderBottom: '1px solid rgba(26,22,18,0.15)', padding: '18px 0' }}>
      <p className="mb-3" style={{ ...mono, fontSize: '10px', letterSpacing: '0.24em', color: '#b3261e' }}>
        ON THE RECORD TODAY
      </p>
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-y-4 gap-x-2">
        {figures.map((f) => (
          <div key={f.label}>
            <p style={{ ...reading, fontSize: '30px', lineHeight: 1, color: '#1a1612', fontWeight: 600 }}>
              {f.value}
            </p>
            <p style={{ ...mono, fontSize: '10px', letterSpacing: '0.12em', color: '#6b6258', marginTop: 4 }}>
              {f.label.toUpperCase()}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-4" style={{ ...reading, fontSize: '14px', lineHeight: 1.6, color: '#6b6258' }}>
        Read live from the record as this page opened, not typed into it. Every crisis, solution
        and wire entry carries a link to the origin it came from; the drawings carry the hand that
        made them.
      </p>
    </section>
  );
}