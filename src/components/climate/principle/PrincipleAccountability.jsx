import React from 'react';
import { Link } from 'react-router-dom';

export default function PrincipleAccountability() {
  return (
    <section className="principle-section principle-accountability" aria-labelledby="no-exemptions">
      <div className="principle-inner">
        <p className="principle-eyebrow">Zero ego means being answerable</p>
        <h2 id="no-exemptions" className="principle-heading">No halo.<br />No exemptions.</h2>
        <p className="principle-accountability-line">Not for a founder.<br />Not for an institution.<br /><strong>Not for us.</strong></p>
        <div className="principle-accountability-facts">
          <div><h3>Built with BASE 1 (AI).</h3><p>It helps build, search, screen and translate. It can be wrong. Automatic screening is not independent verification; some entries remain unsigned. People remain responsible.</p></div>
          <div><h3>Not impact-free.</h3><p>Hosting and AI use electricity. We have no measured footprint for this record. A climate purpose does not cancel a physical cost.</p></div>
        </div>
        <nav className="principle-text-links" aria-label="Apply the same scrutiny to us">
          <Link to="/ClimateMethod">Inspect the method →</Link>
          <Link to="/ClimatePrivacy">Read what we keep →</Link>
          <a href="https://github.com/luxurypodslochlomond-creator/x-x" target="_blank" rel="noopener noreferrer">Read the code ↗<span className="sr-only"> (opens a new tab)</span></a>
          <a href="#the-ai-question">The full AI account ↓</a>
        </nav>
      </div>
    </section>
  );
}