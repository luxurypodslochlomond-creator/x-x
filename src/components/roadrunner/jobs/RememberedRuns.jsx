import React, { useMemo } from 'react';
import useBookSignal from '@/components/roadrunner/useBookSignal';
import { book } from '@/components/roadrunner/bookStore';
import { rememberedRuns, fillFromRun } from '@/components/roadrunner/jobs/rememberedRuns';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { mono, label as labelStyle } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

const chip = {
  display: 'grid',
  gap: 2,
  textAlign: 'left',
  background: 'transparent',
  border: `1px solid ${RR.steel}`,
  borderLeft: `3px solid ${RR.amberDim}`,
  borderRadius: 3,
  padding: '8px 10px',
  cursor: 'pointer',
  color: RR.bone,
};

// ── THE SAME RUN, IN ONE TAP ──────────────────────────────────────────────────
// A new job on a book with runs already on it: the routes this man actually drives, newest
// first, each with who it was for. Tapping one writes the customer, both ends, the way
// round, the wagon, the trailer and the hand into the lines below — and only where those
// lines are still empty. See rememberedRuns.js for the rule.
//
// Silent on a book with no finished runs, because a shelf of empty chips on a man's first
// job is a feature explaining itself before it has anything to say.
export default function RememberedRuns({ draft, onChange }) {
  const { t } = useRoadrunnerLanguage();
  const version = useBookSignal();
  const { runs, fleet } = useMemo(() => {
    const jobs = book.RoadrunnerJob.list({ sort: '-created_date' }) || [];
    const vehicles = book.RoadrunnerVehicle.list() || [];
    return {
      runs: rememberedRuns(jobs).slice(0, 4),
      fleet: {
        vehicles: new Set(vehicles.map((wagon) => wagon.id)),
        drivers: new Set((book.RoadrunnerDriver.list() || []).map((man) => man.id)),
      },
    };
  }, [version]);

  if (!runs.length) return null;

  const take = (run) => {
    const patch = fillFromRun(draft, run, fleet);
    if (Object.keys(patch).length) onChange({ ...draft, ...patch });
  };

  return (
    <div style={{ display: 'grid', gap: 7, marginBottom: 14 }}>
      <span style={labelStyle}>{t('run it again')}</span>
      <div style={{ display: 'grid', gap: 7 }}>
        {runs.map((run) => (
          <button key={run.key} type="button" onClick={() => take(run)} style={chip}>
            <span style={{ fontFamily: mono, fontSize: 13, letterSpacing: '0.02em' }}>
              {`${run.from} → ${run.to}`}
            </span>
            <span style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.08em', color: RR.faint }}>
              {[run.customer, run.count > 1 ? `${run.count}×` : ''].filter(Boolean).join(' · ')}
            </span>
          </button>
        ))}
      </div>
      <p style={{ margin: 0, fontFamily: mono, fontSize: 10, letterSpacing: '0.04em', color: RR.faint }}>
        {t('fills the empty lines — nothing you have written is changed')}
      </p>
    </div>
  );
}