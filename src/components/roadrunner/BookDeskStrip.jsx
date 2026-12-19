import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed } from '@/components/roadrunner/roadrunnerUi';
import { BookMark, LoadMark, PlateMark } from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import useNarrow from '@/components/roadrunner/useNarrow';

// ── THE DESK INSIDE THE BOOK ─────────────────────────────────────────────────
// The job sheet and the readings were built and then given no door. They live at their own
// addresses, they light the book's lamp in the rail, and there was no way to reach either of
// them from anywhere a man would think to look — so Sam Garner's first two notes were finished
// work nobody could find, which is the same as not being built at all.
//
// So the book room has a desk: three sheets, in the order the work meets him. The job comes in
// on the sheet, it is priced in the book, and the readings say what will stop the wagon first.
// One row, three plates, the one he is reading lit. The five doors above stay as they are,
// because a phone has room for five and this is a shelf inside one of them, not four more doors.
const DESK = [
  { to: '/roadrunner/jobs', label: 'the job sheet', Mark: LoadMark },
  { to: '/roadrunner/book', label: 'the book', Mark: BookMark },
  { to: '/roadrunner/readings', label: 'the readings', Mark: PlateMark },
];

export default function BookDeskStrip() {
  const { pathname } = useLocation();
  const { t } = useRoadrunnerLanguage();
  const narrow = useNarrow(760);

  return (
    <nav
      aria-label={t('the desk')}
      style={{
        display: 'flex',
        gap: 6,
        maxWidth: 900,
        margin: '0 auto',
        padding: narrow ? '12px 14px 0' : '18px 18px 0',
      }}
    >
      {DESK.map(({ to, label, Mark }) => {
        const here = pathname === to;
        return (
          <Link
            key={to}
            to={to}
            aria-current={here ? 'page' : undefined}
            style={{
              flex: '1 1 0',
              minWidth: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              minHeight: 44,
              padding: '0 6px',
              borderRadius: 2,
              border: `1px solid ${here ? RR.amber : RR.steel}`,
              background: here ? RR.panel : 'transparent',
              color: here ? RR.bone : RR.faint,
              textDecoration: 'none',
            }}
          >
            <Mark size={narrow ? 14 : 16} tone={here ? RR.amber : RR.amberDim} />
            <span
              style={{
                fontFamily: condensed,
                fontSize: narrow ? 9.5 : 10.5,
                fontWeight: 800,
                letterSpacing: '0.07em',
                lineHeight: 1.1,
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {t(label)}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}