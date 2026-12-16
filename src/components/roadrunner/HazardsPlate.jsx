import React, { useState } from 'react';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { HAZARDS, HAZARD_CLOSE, HAZARD_HEAD } from '@/components/roadrunner/hazards';
import '@/components/roadrunner/roadrunner-hazards.css';

// ── ONE TAP, ONE ANSWER ──────────────────────────────────────────────────────
// No form, no field, no account: a man next to a wagon holds the phone in one hand, so every
// hazard is a single tap that opens the paragraph underneath it. One open at a time, because
// four open paragraphs on a phone is a wall of words and the point is that he can find the one
// he needs. Everything here goes through the yard's own translator, so the plate reads in
// whichever tongue the gantry is set to.
export default function HazardsPlate() {
  const { t } = useRoadrunnerLanguage();
  const [open, setOpen] = useState(null);

  return (
    <section className="rrf-hazards" aria-label={t('the hazards')}>
      <div className="rrf-hazards-tape" aria-hidden="true" />
      <div className="rrf-hazards-head">
        <h2 className="rrf-hazards-title">{t('the hazards')}</h2>
        <p className="rrf-hazards-line">{t(HAZARD_HEAD)}</p>
      </div>

      <ul className="rrf-hazards-list">
        {HAZARDS.map((hazard) => {
          const isOpen = open === hazard.key;
          return (
            <li key={hazard.key}>
              <button
                type="button"
                className="rrf-hazard"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : hazard.key)}
              >
                <span className="rrf-hazard-lamp" aria-hidden="true">!</span>
                <span className="rrf-hazard-words">
                  <span className="rrf-hazard-title">{t(hazard.title)}</span>
                  <span className="rrf-hazard-short">{t(hazard.short)}</span>
                </span>
                <span className="rrf-hazard-open" aria-hidden="true">{isOpen ? '−' : '+'}</span>
              </button>
              {isOpen ? <p className="rrf-hazard-said">{t(hazard.line)}</p> : null}
            </li>
          );
        })}
      </ul>

      <p className="rrf-hazards-foot">{t(HAZARD_CLOSE)}</p>
    </section>
  );
}