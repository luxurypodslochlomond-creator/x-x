import React from 'react';
import { Link } from 'react-router-dom';
import { lastCopy } from '@/components/roadrunner/bookBackup';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE ONE LINE THAT PREVENTS THE WORST MORNING ────────────────────────────
// The book is kept on this phone and nowhere else. That is what lets it open at a gate with
// no signal, and it is also how a year of tickets and signed delivery notes could go missing
// in a second: a browser cleared, a handset lost, a lad handed the wrong phone.
//
// The way out already existed — the whole book leaves as one sealed file — but it was buried
// in the drawer, which is the room a man visits when a customer asks for a paper, not the room
// he visits to protect his own record. So it says one thing, in one line, where the work is.
//
// And it only says it when it is worth saying: never copied, or longer than a week ago. A
// warning that is always on is a warning nobody reads, and this book has to stay quiet enough
// that a man keeps using it.
const WEEK = 7 * 24 * 60 * 60 * 1000;

const when = (iso, t) => {
  if (!iso) return t('never');
  const at = new Date(iso);
  if (Number.isNaN(at.getTime())) return t('never');
  const days = Math.floor((Date.now() - at.getTime()) / (24 * 60 * 60 * 1000));
  if (days <= 0) return t('today');
  if (days === 1) return t('yesterday');
  return t('{n} days ago', { n: days });
};

export default function BookSafety({ records = 0 }) {
  const { t } = useRoadrunnerLanguage();
  // Nothing on the book yet means nothing to lose, and a warning about an empty shelf is noise.
  if (!records) return null;

  const iso = lastCopy();
  const stale = !iso || Date.now() - new Date(iso).getTime() > WEEK;
  if (!stale) return null;

  return (
    <p className="rr-sheet-safety">
      {t('This book is on this phone and nowhere else.')}{' '}
      {t('Last copy taken: {when}.', { when: when(iso, t) })}{' '}
      <Link to="/RoadrunnerArchive">{t('Take a copy')}</Link>
    </p>
  );
}