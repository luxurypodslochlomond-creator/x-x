import React, { useMemo, useRef, useState } from 'react';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { HAZARDS, HAZARD_CLOSE, HAZARD_HEAD } from '@/components/roadrunner/hazards';
import { HAZARD_MARKS } from '@/components/roadrunner/HazardMarks';
import { readTheBook } from '@/components/roadrunner/hazardBook';
import HazardOnTheBook from '@/components/roadrunner/HazardOnTheBook';
import '@/components/roadrunner/roadrunner-hazards.css';

// ── FIVE TILES, NOT FIVE ROWS ─────────────────────────────────────────────────
// Brian, 20 December: "think hazards should be on a tile format and be most custom coloured
// etc bro for right reasons... and when click bro have some coolasfuck intel for all scenarios".
//
// He was right, and the reason is not decoration. Five rows of grey read as a manual, and a
// man standing next to a wagon does not read a manual: he looks for the one thing that is
// about to stop him. A tile with its own colour and its own mark is found by eye in about a
// second, which is the only budget there is when the gate is open and the load is waiting.
//
// So the plate is a board now. Each hazard is a tile in its own colour. Press one and a sheet
// opens underneath with three things and no more: what it is, what to have in the cab, and the
// next hazard it drags in with it. One sheet at a time, because four open sheets on a phone is
// the wall of words this was built to avoid.
//
// Nothing about the data changed. Same five, same words, same reading of his own book, same
// translator — this is the plate's shape, and the intel that was always in it is now reachable
// in one tap instead of two.
export default function HazardsPlate() {
  const { t } = useRoadrunnerLanguage();
  const [open, setOpen] = useState(null);

  // One read when the plate appears: localStorage only, no request, no signal needed.
  const view = useMemo(() => readTheBook(), []);

  // The thread is a wire and it is live: pressing it opens the hazard it names and puts the
  // focus on that tile, so a phone reader is looking at the right words and a keyboard reader
  // lands on the right button.
  const tiles = useRef({});
  const follow = (hazard) => {
    const next = (hazard.ties || [])[0];
    if (!next) return;
    setOpen(next);
    const node = tiles.current[next];
    if (node) node.focus();
  };

  const openHazard = HAZARDS.find((h) => h.key === open) || null;

  return (
    <section className="rrf-hazards" aria-label={t('the hazards')}>
      <div className="rrf-hazards-tape" aria-hidden="true" />
      <div className="rrf-hazards-head">
        <h2 className="rrf-hazards-title">{t('the hazards')}</h2>
        <p className="rrf-hazards-line">{t(HAZARD_HEAD)}</p>
      </div>

      <ul className="rrf-hazards-grid">
        {HAZARDS.map((hazard) => {
          const isOpen = open === hazard.key;
          const Mark = HAZARD_MARKS[hazard.mark];
          const isTied = Boolean(openHazard) && openHazard.key !== hazard.key && (openHazard.ties || []).includes(hazard.key);
          return (
            <li key={hazard.key}>
              <button
                type="button"
                ref={(node) => { tiles.current[hazard.key] = node; }}
                className={isTied ? 'rrf-hazard-tile is-tied' : 'rrf-hazard-tile'}
                style={{ '--hazard': hazard.hue, background: `${hazard.hue}12` }}
                aria-expanded={isOpen}
                aria-controls="rrf-hazard-sheet"
                onClick={() => setOpen(isOpen ? null : hazard.key)}
              >
                <span className="rrf-hazard-tile-mark" aria-hidden="true"><Mark /></span>
                <span className="rrf-hazard-tile-title">{t(hazard.title)}</span>
                <HazardOnTheBook row={view.rows[hazard.key] || null} />
              </button>
            </li>
          );
        })}
      </ul>

      {/* ── THE INTEL, IN ONE SHEET ─────────────────────────────────────────────
          The colour of the tile carries into the sheet, so a man is never in doubt which of
          the five he just opened. Three lines only: what it is, what to carry, what it pulls
          in next. */}
      {openHazard ? (
        <div
          id="rrf-hazard-sheet"
          className="rrf-hazard-sheet"
          style={{ '--hazard': openHazard.hue, background: `${openHazard.hue}0D` }}
        >
          <div className="rrf-hazard-sheet-title">{t(openHazard.title)}</div>
          <p className="rrf-hazard-said">{t(openHazard.line)}</p>
          <p className="rrf-hazard-carry">
            <span className="rrf-hazard-carry-label">{t('in the cab')}</span>
            {t(openHazard.carry)}
          </p>
          <button type="button" className="rrf-hazard-thread" onClick={() => follow(openHazard)}>
            {t(openHazard.thread)}
          </button>
        </div>
      ) : null}

      {/* ── ONE LINE, NOT THREE ─────────────────────────────────────────────────
          Brian, 27 December: "seems like lots of word to me still... simple bri simple mind
          traffic lights". Three paragraphs of small print under a board of five tiles was the
          last place on the yard still shaped like a manual. The count of loads stays, because
          that is what makes this a reading of his own book rather than a poster; the honest
          line about whose reading it is stays, because it is the one that matters. The rest
          was the plate explaining itself, and the plate does not need to. */}
      <p className="rrf-hazards-foot">
        {view.loads ? `${t('read against {n} loads in this book, on this phone', { n: view.loads })}. ` : ''}
        {t(HAZARD_CLOSE)}
      </p>
    </section>
  );
}