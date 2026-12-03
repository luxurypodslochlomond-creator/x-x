import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';

const SERIES = [
  { name: 'Stacking Up Resilience', when: '2026', to: 'https://www.ceew.in/what-on-earth' },
  { name: 'The Energy Relay', when: '7 Oct 2026', to: 'https://www.ceew.in/what-on-earth/energy-relay' },
  { name: 'Love At First Light', when: '23 Sep 2026', to: 'https://www.ceew.in/what-on-earth/love-first-light' },
  { name: 'Revolution EV-olution!', when: '9 Sep 2026', to: 'https://www.ceew.in/what-on-earth/revolution-ev-olution' },
  { name: 'Rain Check!', when: '26 Aug 2026', to: 'https://www.ceew.in/what-on-earth/rain-check' },
  { name: 'Heat’s Got Nowhere to Hide!', when: '12 Aug 2026', to: 'https://www.ceew.in/what-on-earth/heats-got-nowhere-hide' },
  { name: 'Hidden in Plain Sight', when: '29 Jul 2026', to: 'https://www.ceew.in/what-on-earth/hidden-plain-sight' },
  { name: 'Making a World of Difference!', when: '6 May 2026', to: 'https://www.ceew.in/what-on-earth/making-world-difference' },
  { name: 'The Way to Live Longer!', when: '25 Mar 2026', to: 'https://www.ceew.in/what-on-earth/way-live-longer' },
  { name: 'A Tale of Two Cities', when: '11 Feb 2026', to: 'https://www.ceew.in/what-on-earth/tale-two-cities' },
];

// ── WHERE THE DRAWINGS CAME FROM, IN ONE SENTENCE AND ONE LIST ─────────────────
// The block used to open on "A nod to the cartoons Janine shared" and then explain itself in
// seven lines of housekeeping. Brian, 28 November: "not sure what it's saying". So it says the
// one thing that matters first — whose the work is — and then gives the list of where each
// drawing was first published, in date order, with the links kept exactly as they were.
export default function CartoonSources() {
  return <section className="wall-sources" aria-labelledby="wall-sources-title">
    <h3 className="wall-sources-title" id="wall-sources-title">Where the drawings come from</h3>
    {/* ── WHOSE THE ROOM IS, IN THE ORDER IT CAME ────────────────────────────────
        Brian, 3 December: "on the wall… the order still not right as got CEEW in places
        where should be CAIB first, sir, is that on purpose?"
        It was not on purpose, and it was worse than an order: this band is called Where the
        drawings come from, and it named only CEEW. The biennial the room was gathered for —
        Francis Umendu Odupute's, since 2012, the reason a wall exists here at all, and where
        most of the drawings came in — was not mentioned in it anywhere. So the provenance
        band credited one group and left out the one that started it.
        The biennial now comes first because it did come first, in the record and in time, and
        both are named with a door each: the room's own page for CAIB, CEEW's own page for the
        series. Nothing about CEEW's credit is reduced — it is exactly as it was, one line
        further down, which is where it belongs and not where it was put by accident. */}
    <p className="wall-sources-lede">
      The drawings here come from two places, and each keeps the credit of whoever holds it.
      The room began with the 8th CartoonAFRICA International Biennial (CAIB) at the National
      Museum, Benin City, 28–30 November 2026 — Francis Umendu Odupute’s, since 2012 — and much
      of what hangs here came in through it. The climate cartoons from India are CEEW’s, from
      their series <em>What On Earth!®</em>. They stay CEEW’s: they hang here with permission,
      and every one keeps CEEW’s credit and its link to where it was first published.
    </p>
    <div className="wall-sources-doors">
      <Link className="wall-sources-door" to="/ClimateCartoons/CAIB">
        CartoonAFRICA and this record <ArrowRight size={18} aria-hidden="true" />
      </Link>
      <a className="wall-sources-door" href="https://www.ceew.in/what-on-earth" target="_blank" rel="noopener noreferrer">
        What On Earth!® at CEEW <ArrowUpRight size={18} aria-hidden="true" />
      </a>
    </div>
    <details className="wall-sources-list">
      <summary>All ten CEEW drawings in the series <ChevronDown size={16} aria-hidden="true" /></summary>
      <ol>
        {SERIES.map((item, index) => <li key={item.name}>
          <a href={item.to} target="_blank" rel="noopener noreferrer">
            <span className="wall-source-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <span className="wall-source-name">{item.name}</span>
            <span className="wall-source-when">{item.when}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </li>)}
      </ol>
    </details>
    <p className="wall-sources-copyright">© Council on Energy, Environment and Water, 2026.</p>
  </section>;
}