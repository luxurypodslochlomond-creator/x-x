import React from 'react';

const PASSES = [0, 1, 2, 5, 10, 20];
const RATES = [0, 0.01, 0.3];
const remaining = (rate, passes) => 100 * Math.pow(1 - rate, passes);
const percent = (value) => `${Number(value.toFixed(2))}%`;
// ── A TOLL, NAMED AS A TOLL ───────────────────────────────────────────────────
// Brian, 10 December: "% each time feels wrong to me bro". It was wrong, because it was
// worded as though the thing itself were shrinking. What shrinks is what is left after a
// toll, and a toll is a decision somebody made — not a fact of the object. The words say
// so now, and "nothing taken" is the only row that keeps its own name.
const label = (rate) => (rate === 0 ? 'Nothing taken' : `${rate * 100}% toll each hand`);

export default function XEqualsXMathsRows() {
  return (
    <figure className="covenant-maths-comparison">
      <figcaption>A toll on the same pot, carried twenty times</figcaption>
      <ol className="covenant-maths-rows">
        {RATES.map((rate) => (
          <li key={rate} data-no-cut={rate === 0 ? '' : undefined}>
            <div className="covenant-maths-row-head">
              <span className="covenant-maths-rate">{label(rate)}</span>
              <strong className="covenant-maths-result">{percent(remaining(rate, 20))} <span>left after 20 hands</span></strong>
            </div>
            <div className="covenant-maths-bars" aria-hidden="true">
              {PASSES.map((pass) => (
                <div className="covenant-maths-checkpoint" key={pass}>
                  <div className="covenant-maths-bar-space">
                    <span className="covenant-maths-bar" style={{ height: `${remaining(rate, pass)}%` }} />
                  </div>
                  <span className="covenant-maths-pass">{pass}</span>
                </div>
              ))}
            </div>
            <ul className="sr-only">
              {PASSES.map((pass) => <li key={pass}>After {pass} hands: {percent(remaining(rate, pass))} remains.</li>)}
            </ul>
          </li>
        ))}
      </ol>
      <p className="covenant-maths-axis">
        Number under each bar = hands it has passed through · start = 100% · a toll is a
        decision somebody made, not a fact about the thing being carried
      </p>
    </figure>
  );
}