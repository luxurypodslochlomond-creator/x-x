import React, { useMemo, useRef, useState } from 'react';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { HAZARDS, HAZARD_CLOSE, HAZARD_HEAD, HAZARD_KEEP } from '@/components/roadrunner/hazards';
import { HAZARD_MARKS } from '@/components/roadrunner/HazardMarks';
import { readTheBook } from '@/components/roadrunner/hazardBook';
import HazardOnTheBook from '@/components/roadrunner/HazardOnTheBook';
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

  // ── READ ONCE, ON THE PHONE, FROM HIS OWN BOOK ──────────────────────────────
  // One read when the plate appears: localStorage only, no request, no signal needed, and no
  // second read while he is standing there looking at it. Memoised on nothing because there is
  // nothing to depend on — the book cannot change while this page is the page he is on.
  const view = useMemo(() => readTheBook(), []);

  // ── THE THREAD IS A WIRE, AND IT IS LIVE ────────────────────────────────────
  // The line under an open hazard names the next one it drags in with it, so the line is the
  // way to it: press it and that hazard opens, with the focus following so a phone reader is
  // looking at the right paragraph and a keyboard reader lands on the right button. The ring
  // closes — the hours lead back to the T1 — and it can be walked round in either direction.
  const rows = useRef({});
  const follow = (hazard) => {
    const next = (hazard.ties || [])[0];
    if (!next) return;
    setOpen(next);
    const node = rows.current[next];
    if (node) node.focus();
  };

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
          const Mark = HAZARD_MARKS[hazard.mark];
          const openHazard = HAZARDS.find((h) => h.key === open);
          const isTied = Boolean(openHazard) && openHazard.key !== hazard.key && (openHazard.ties || []).includes(hazard.key);
          return (
            <li key={hazard.key}>
              <button
                type="button"
                ref={(node) => { rows.current[hazard.key] = node; }}
                className={isTied ? 'rrf-hazard is-tied' : 'rrf-hazard'}
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : hazard.key)}
              >
                <span className="rrf-hazard-mark" aria-hidden="true"><Mark /></span>
                <span className="rrf-hazard-words">
                  <span className="rrf-hazard-title">{t(hazard.title)}</span>
                  <span className="rrf-hazard-short">{t(hazard.short)}</span>
                  <HazardOnTheBook row={view.rows[hazard.key] || null} />
                </span>
                <span className="rrf-hazard-open" aria-hidden="true">{isOpen ? '−' : '+'}</span>
              </button>
              {isOpen ? (
                <>
                  <p className="rrf-hazard-said">{t(hazard.line)}</p>
                  <button type="button" className="rrf-hazard-thread" onClick={() => follow(hazard)}>
                    {t(hazard.thread)}
                  </button>
                </>
              ) : null}
            </li>
          );
        })}
      </ul>

      {/* ── SAID AFTER IT, NOT BEFORE ────────────────────────────────────────────
          Which book was read, and when, so the numbers under each hazard cannot be mistaken
          for a general claim about the law: a reading of his own paperwork, taken just now, on
          this phone, and nothing sent. It used to open the plate, which meant the first thing
          a man read on the front page was a note about data. It belongs at the foot, where the
          man who wants to know how the numbers were made will find it, and the man who just
          wants the answer never has to. */}
      <p className="rrf-hazards-book">
        {view.loads
          ? t('read against {n} loads in this book, on this phone, just now. Nothing sent.', { n: view.loads })
          : t('no loads in the book yet — the plate stands on its own.')}
      </p>
      <p className="rrf-hazards-keep">{t(HAZARD_KEEP)}</p>
      <p className="rrf-hazards-foot">{t(HAZARD_CLOSE)}</p>
    </section>
  );
}