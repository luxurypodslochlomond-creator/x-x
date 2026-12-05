import React from 'react';

const JOBS = [
  { n: '01', title: 'Check three entries', line: 'Pick the ones you half believe, not the easy ones.' },
  { n: '02', title: 'Bring one thing', line: 'Something working that others could copy, with its origin attached. Not a screenshot.' },
  { n: '03', title: 'Find one you think is wrong', line: 'Not to be polite about it. This is the most useful hour anybody gives this record.' },
];

// Three sessions, set as a contents list rather than three cards in a grid: the numeral
// stands on its own in the margin, a hairline separates each from the next, and there is
// nothing to click. A card is a thing to be picked up; this is a list of work.
export default function WitnessJobs() {
  return (
    <section className="witness-jobs">
      <p className="witness-eyebrow">Three sessions, not a programme</p>
      <ol>
        {JOBS.map((job) => (
          <li key={job.n}>
            <span className="witness-num" aria-hidden="true">{job.n}</span>
            <div>
              <h2 className="witness-job-title">{job.title}</h2>
              <p className="witness-job-line">{job.line}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="witness-close-line">
        An hour is the real commitment. Nobody is counting it, and nobody will ask you for it.
      </p>
    </section>
  );
}