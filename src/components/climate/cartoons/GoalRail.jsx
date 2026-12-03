import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GOALS } from '@/components/climate/cartoons/cartoonGoals';
import { goalColour } from '@/components/climate/cartoons/goalColours';

export default function GoalRail({ selected, onSelect }) {
  const rail = useRef(null);
  useEffect(() => {
    const active = rail.current.querySelector('[aria-pressed="true"]');
    if (active) rail.current.scrollLeft = active.offsetLeft - rail.current.offsetLeft - (rail.current.clientWidth - active.clientWidth) / 2;
  }, [selected]);
  const move = direction => rail.current.scrollBy({ left: direction * rail.current.clientWidth * .8 });
  return <nav className="promise-goal-rail" aria-label="Choose one of the seventeen goals">
    <div className="promise-rail-head"><h3>Read the connections</h3><div>
      <button type="button" onClick={() => move(-1)} aria-label="Previous goals"><ArrowLeft size={20} aria-hidden="true" /></button>
      <button type="button" onClick={() => move(1)} aria-label="Next goals"><ArrowRight size={20} aria-hidden="true" /></button>
    </div></div>
    <div className="promise-rail-scroll" ref={rail}>{GOALS.map(goal => <button type="button" key={goal.n} id={`goal-button-${goal.n}`} aria-pressed={selected === goal.n} aria-controls={selected === goal.n ? `goal-panel-${goal.n}` : undefined} onClick={() => onSelect(goal.n)}>
      <span style={{ borderTopColor: goalColour(goal.n) }}>{String(goal.n).padStart(2, '0')}</span>{goal.name}
    </button>)}</div>
  </nav>;
}