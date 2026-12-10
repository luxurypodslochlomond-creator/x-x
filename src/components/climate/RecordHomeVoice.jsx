import React, { useEffect, useState } from 'react';
import RecordHomeDesktopVoice from '@/components/climate/RecordHomeDesktopVoice';
import RecordHomeMobileVoice from '@/components/climate/RecordHomeMobileVoice';
import { Link } from 'react-router-dom';
import PeaceBell from '@/components/climate/PeaceBell';
import ShareCardButton from '@/components/climate/ShareCardButton';
import { buildRecordShareCard } from '@/components/climate/shareCardImage';
import { RECORD_LINK, RECORD_SHARE_TITLE, RECORD_SHARE_LINE } from '@/components/climate/shareRecordCard';
import '@/components/climate/record-home-opening.css';

// ── THE FRONT SHEET OF A RECORD, NOT A POSTER ──────────────────────────────────
// Brian, 10 December: "looks like brochure on desktop. how do we make it coolasfuck?"
//
// He was describing the shape, not the colours. Everything on this band was centred in a
// column: a yellow quotation in a box, the record's name under it in letters the width of a
// billboard, then a button. Centred, boxed, stacked, and one big picture behind it — that is
// a poster, and a poster is what a brochure is made of. A record does not address a crowd.
// It is a sheet with a date on it, a name down the left, and the facts ruled across.
//
// So the band is a front sheet now, and the register comes from the arrangement rather than
// from a bigger typeface:
//
//   · a dateline ruled across the top — what this is, the day it is being read, and the one
//     promise that makes the rest of it worth anything
//   · the record's own name down the left, set as a title rather than a billboard, with the
//     one line that says what it is, and the door to x = x in the same breath
//   · Jane in the margin on the right, in the record's serif — one quoted line from a person
//     who has spent a life in it, at the size a quotation is set, not at the size of an
//     advertisement
//
// Nothing has been taken off the page: the voice, the sentence, the principle, the bell and
// the way to pass the record on are all still here, and every word of them is unchanged.
export default function RecordHomeVoice({ copy }) {
  const [layout, setLayout] = useState(() => window.innerWidth < 640 ? 'mobile' : window.innerWidth >= 1024 ? 'desktop' : 'tablet');
  useEffect(() => {
    const phone = window.matchMedia('(max-width: 639px)');
    const desktop = window.matchMedia('(min-width: 1024px)');
    const sync = () => setLayout(desktop.matches ? 'desktop' : phone.matches ? 'mobile' : 'tablet');
    phone.addEventListener('change', sync);
    desktop.addEventListener('change', sync);
    return () => {
      phone.removeEventListener('change', sync);
      desktop.removeEventListener('change', sync);
    };
  }, []);
  if (layout === 'desktop') return <RecordHomeDesktopVoice copy={copy} />;
  if (layout === 'mobile') return <RecordHomeMobileVoice copy={copy} />;

  const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <section
      aria-labelledby="record-home-title"
      className="record-home-voice relative z-10 px-5 py-6 record-header-type text-record-bone lg:px-10 lg:py-9"
    >
      {/* ── THE DATELINE ──────────────────────────────────────────────────────────
          A newspaper puts one at the head of the front page and it does the same work here:
          it tells the reader on what day this sheet was read, and that every entry on it
          carries its source.
          ── AND IT NO LONGER SAYS "THE RECORD OF THE TIME" ────────────────────────
          Brian, 10 December: "you sure we need date and records of time bro… doesn't look
          right." It did not: the yellow band at the very top of the page already says "this
          is the record of the time", and the same four words were printed again three lines
          below it, with the date pushed to the far edge to make room for them. One phrase,
          said twice, one above the other, is what made the head of the page read wrong.
          The phrase belongs to the band. The date belongs here, and it stands alone. */}
      <div className="record-home-dateline flex items-baseline justify-between gap-x-6 border-b border-record-bone/25 pb-2 text-[10px] text-record-bone/70">
        <span className="whitespace-nowrap">{today}</span>
        <span className="hidden sm:inline">Every entry carries its source</span>
      </div>

      <div className="record-home-voice-copy mt-6 grid gap-7 lg:mt-8 lg:grid-cols-[minmax(0,60ch)_minmax(0,23rem)] lg:items-start lg:justify-between">
        <div className="record-home-title-block min-w-0">
          <h1 id="record-home-title" className="record-home-title record-opening-title">
            {copy.title_a}{' '}
            <span className="text-cartoon-sun">{copy.title_b}</span>{' '}
            {copy.title_c}
          </h1>

          {/* ── THE ONE LINE THAT SAYS WHAT THIS IS ────────────────────────────────
              Brian, 30 November: "nothing really explains". He was right, and the fault was
              smaller than it looked: the explanation was already written — copy.sub, in every
              language this page carries — and had never been rendered anywhere. One line, under
              the title, and it is the whole answer: what is happening, what is working, and who
              is doing something about it. */}
          <p className="mt-3 max-w-[54ch] text-[13px] leading-relaxed text-record-bone/85 lg:text-sm">
            {copy.sub}
            {/* ── THE ONE LINE THAT JOINS THIS PAGE TO THE MARK ───────────────────
                Brian, 9 December: "feels disconnected to the commons the site record im getting
                mixed up which is which." The two pages had no door between them on the way in —
                x = x was reachable only from the foot of the record, which is not where a
                newcomer looks, and nothing on this page named the principle behind it. */}
            <Link to="/XEqualsX" className="record-home-principle">
              The principle behind it is <span translate="no">x = x</span> →
            </Link>
          </p>

          {/* ── ONE DOOR, AND EVERY ROOM BEHIND IT ────────────────────────────────
              There were two yellow plates here, and the second one — "Post to LinkedIn" —
              was a garish patch over a fault that belonged to the share itself. The patch is
              gone and the fault is mended where it lived. One plate, and the window behind it
              carries LinkedIn, the code and the rest of the world on every device. */}
          <div className="record-home-pass mt-4">
            <span className="text-[10px] text-record-bone">{copy.service}</span>
            <ShareCardButton
              entry={{ id: 'record-of-the-time', title: RECORD_SHARE_TITLE }}
              build={buildRecordShareCard}
              link={RECORD_LINK}
              description={RECORD_SHARE_LINE}
              label="Share the record"
              instant
              includeMessage
              inline
              windowTitle="Share the record"
              alt="The record’s painting: the living Earth beneath a star-filled sky"
            />
          </div>
        </div>

        {/* ── A VOICE ON THE RECORD, IN THE MARGIN ──────────────────────────────────
            Brian, 20 November: "move dr Jane section up so sits on red line just under the top
            level nav." She keeps the top of the page and the red line; what she loses is the
            yellow box and the capitals, because a person's sentence set like a headline is the
            loudest thing a brochure does. The record sets a quotation in its own serif — see
            record-reading.css, where that is the one place the serif speaks — so her line is
            simply read, at the size a sentence is read at, with her name under it. */}
        <aside className="record-home-quotation flex flex-col items-start gap-2.5 border-record-bone/25 lg:border-l lg:pl-7">
          <span className="flex items-center gap-2.5 text-[9.5px] text-record-bone/65">
            A voice on the record
            <PeaceBell size={22} color="rgb(var(--cartoon-sun))" href="https://webtv.un.org/en/asset/k13/k13z7vjtvs" />
          </span>
          <blockquote className="normal-case tracking-normal text-cartoon-sun">
            “Every single day, we hold the power to shape the world around us.”
          </blockquote>
          <p className="record-header-type text-[10px] leading-relaxed text-record-bone/85">
            Dr. Jane Goodall ·{' '}
            <a
              href="https://janegoodall.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-dotted underline-offset-4 hover:text-cartoon-sun"
            >
              the Jane Goodall Institute
            </a>
          </p>
        </aside>
      </div>
    </section>
  );
}