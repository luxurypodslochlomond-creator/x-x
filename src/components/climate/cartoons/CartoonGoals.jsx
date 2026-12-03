import React, { useEffect, useState } from 'react';
import PromiseGallery from '@/components/climate/cartoons/PromiseGallery';
import GoalRail from '@/components/climate/cartoons/GoalRail';
import { GOALS, GOALS_SOURCE } from '@/components/climate/cartoons/cartoonGoals';
import GoalRow from '@/components/climate/cartoons/GoalRow';
import '@/components/climate/cartoons/cartoon-goals.css';
import '@/components/climate/cartoons/promise-wall.css';

export default function CartoonGoals({ visible = true }) {
  const [openGoal, setOpenGoal] = useState(13);
  useEffect(() => {
    const openFromAddress = () => {
      const match = window.location.hash.match(/^#goal-(?:button|panel)-(\d+)$/);
      if (match && GOALS.some(goal => goal.n === Number(match[1]))) setOpenGoal(Number(match[1]));
    };
    openFromAddress();
    window.addEventListener('hashchange', openFromAddress);
    return () => window.removeEventListener('hashchange', openFromAddress);
  }, []);
  const selected = GOALS.find(goal => goal.n === openGoal);
  return <section className="cartoon-goals promise-wall" id="cartoon-goals" aria-labelledby="cartoon-goals-title">
    <header className="promise-opening">
      <div><p className="promise-kicker">The wall against the promises</p><h2 id="cartoon-goals-title" className="promise-title">The drawings.<br />Then the promises.</h2></div>
      <p className="promise-lede">Start with the work. Then open a goal and see why a drawing has been connected to it.</p>
    </header>
    <PromiseGallery visible={visible} />
    <p className="promise-method">One drawing can speak to several goals. These are the record’s readings or the sender’s choices, not UN approval. A connection is a reading, not a measure of progress.</p>
    <GoalRail selected={openGoal} onSelect={setOpenGoal} />
    <ol className="promise-goal-panels"><GoalRow key={selected.n} goal={selected} visible={visible} /></ol>
    <div className="cartoon-goals-foot">
      <p>Connection review · 28 November 2026: the ozone cartoon and “Earth Day” remain on the wall, but their Goal 13 placements have been withdrawn. Ozone depletion alone and a title alone were not sufficient reasons. <a href="https://science.nasa.gov/climate-change/faq/is-the-ozone-hole-causing-climate-change/" target="_blank" rel="noopener noreferrer">NASA on ozone and climate ↗</a></p>
      <p>{GOALS_SOURCE.line} <a href={GOALS_SOURCE.url} target="_blank" rel="noopener noreferrer">{GOALS_SOURCE.name} ↗</a></p>
      <p><a href="#press-wall">Back to the drawings</a> · <a href="#cartoon-your-turn">Send a drawing without choosing a goal</a></p>
    </div>
  </section>;
}