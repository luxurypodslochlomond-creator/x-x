import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// ── FOUR DOORS, AND EACH ONE IS A CHECK RATHER THAN A CLAIM ────────────────────
// A host with five minutes does not want a tour. They want to be able to test the thing in
// front of them. So each door here answers one question a funder actually asks, and the
// seals door is the one designed to be used against the record: it lets a stranger prove
// the copy they are reading is the copy that was published, without asking anybody.

const CHECKS = [
  { to: '/TogetherChangeClimate', label: 'Read it', what: 'The record itself, as a reader meets it. Nothing gated.' },
  { to: '/ClimateMethod', label: 'See how it is made', what: 'Sources, verification, who decides, and how a correction is made.' },
  { to: '/ClimateSeals', label: 'Prove it is unaltered', what: 'Run the fingerprint check in your own browser. Do not take our word for it.' },
  { to: '/WhatWeBuilt', label: 'See the whole of it', what: 'Everything built, with every claim opening the thing it claims.' },
];

export default function HostSheetChecks() {
  return (
    <section aria-labelledby="hostsheet-checks" className="hostsheet-checks">
      <p className="hostsheet-kicker">Check it yourself</p>
      <h2 id="hostsheet-checks">Four doors, no tour</h2>
      <div className="hostsheet-check-grid">
        {CHECKS.map((check) => (
          <Link key={check.to} to={check.to} className="hostsheet-check">
            <span className="hostsheet-check-label">{check.label}</span>
            <span className="hostsheet-check-what">{check.what}</span>
            <ArrowRight size={16} aria-hidden="true" className="hostsheet-check-arrow" />
          </Link>
        ))}
      </div>
    </section>
  );
}