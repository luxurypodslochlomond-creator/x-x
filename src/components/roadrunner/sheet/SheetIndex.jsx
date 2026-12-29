import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { YARD_DOORS } from '@/components/roadrunner/roadrunnerDoors';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE CONTENTS PAGE ─────────────────────────────────────────────────────────
// The rooms of the book, in the order a day runs, numbered like a contents page and
// set large enough to hit with a glove on. The room a man is standing in is laid in
// ink rather than underlined, because an underline is what a link does and this is a
// place, not a link.
//
// It is a full sheet, not a drawer and not a menu hanging off a bar: opening it should
// feel like turning to the front of the book, and closing it should put him back on the
// page he was reading with nothing moved.
export default function SheetIndex({ open, onClose, current }) {
  const { t } = useRoadrunnerLanguage();

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="rr-index-sheet" role="dialog" aria-modal="true" aria-label={t('contents')}>
      <div className="rr-index-inner">
        <div className="rr-index-top">
          <span className="rr-index-kicker">{t('contents')}</span>
          <button type="button" className="rr-index-close" onClick={onClose}>{t('close')}</button>
        </div>

        <ol className="rr-index-list">
          {YARD_DOORS.map(({ key, label, gloss, to }, index) => (
            <li key={key} className={current === key ? 'is-here' : undefined}>
              <Link to={to} onClick={onClose} aria-current={current === key ? 'page' : undefined}>
                <span className="rr-index-no">{String(index + 1).padStart(2, '0')}</span>
                <span className="rr-index-words">
                  <span className="rr-index-name">{t(label)}</span>
                  <span className="rr-index-gloss">{t(gloss)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>

        <div className="rr-index-foot">
          <Link to="/roadrunner" onClick={onClose}>{t('the yard')}</Link>
          <Link to="/RoadrunnerTerms" onClick={onClose}>{t('terms')}</Link>
          <Link to="/roadrunner/what-it-costs" onClick={onClose}>{t('your say')}</Link>
        </div>
      </div>
    </div>
  );
}