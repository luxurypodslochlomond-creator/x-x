import React from 'react';

const PASSES = [0, 1, 2, 5, 10, 20];
const RATES = [0, 0.01, 0.3];
const remaining = (rate, passes) => 100 * Math.pow(1 - rate, passes);
const percent = (value) => `${Number(value.toFixed(2))}%`;

export default function XEqualsXMathsRows() {
  return (
    <figure className="covenant-maths-comparison">
      <figcaption>One gift of 100, carried twenty times. Nothing added back along the way.</figcaption>
      <ol className="covenant-maths-rows">
        {RATES.map((rate) => (
          <li key={rate} data-no-cut={rate === 0 ? '' : undefined}>
            <div className="covenant-maths-row-head">
              <span className="covenant-maths-rate">{rate * 100}% taken each pass</span>
              <strong className="covenant-maths-result">{percent(remaining(rate, 20))} <span>left after 20</span></strong>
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
              {PASSES.map((pass) => <li key={pass}>After {pass} passes: {percent(remaining(rate, pass))} remains.</li>)}
            </ul>
          </li>
        ))}
      </ol>
      <p className="covenant-maths-axis">Passes beneath each bar · starting amount = 100%</p>
    </figure>
  );
}