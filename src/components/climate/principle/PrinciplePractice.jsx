import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const RULES = [
  { title: 'No bidding for the front.', body: 'No advertising, paid placement or paid boosts. The record is organised around crises, solutions and actions, not an auction for attention.', to: '/TogetherChangeClimate', link: 'Read the record' },
  { title: 'Keep the hand with the work.', body: 'Sources stay named. Artists keep their credit and their rights. A drawing is a person’s work, not anonymous fuel for a feed.', to: '/ClimateCartoons', link: 'Meet the hands on the Wall' },
  { title: 'Correction beats reputation.', body: 'A claim should lead to its source. A correction should say what changed. Neither a founder nor a machine gets the last word just because it is theirs.', to: '/ClimateMethod#corrections', link: 'Read the method and corrections' },
  { title: 'Care is work. Work has costs.', body: 'Artists deserve payment. Hosting and maintenance are not free. Money should be accounted for, not confused with the right to control the record.', to: '/ClimateLedger', link: 'Follow the money' },
];

export default function PrinciplePractice() {
  return (
    <section className="principle-section principle-practice" aria-labelledby="practice-heading">
      <div className="principle-inner">
        <p className="principle-eyebrow">04 / Make it a rule, not a slogan</p>
        <h2 id="practice-heading" className="principle-heading">A commons.<br /><span>Not a captive audience.</span></h2>
        <p className="principle-intro">The Commons keeps climate evidence, art and practical responses together so people can find, question and use them. These are the rules it must answer to.</p>
        <ol className="principle-practice-list">
          {RULES.map(({ title, body, to, link }, index) => (
            <li key={to}>
              <span className="principle-rule-number" aria-hidden="true">0{index + 1}</span>
              <div><h3>{title}</h3><p>{body}</p><Link to={to}>{link}<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}