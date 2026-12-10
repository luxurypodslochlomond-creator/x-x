import React from 'react';
import { Link } from 'react-router-dom';
import PeaceBell from '@/components/climate/PeaceBell';
import ShareCardButton from '@/components/climate/ShareCardButton';
import { buildRecordShareCard } from '@/components/climate/shareCardImage';
import { RECORD_LINK, RECORD_SHARE_TITLE, RECORD_SHARE_LINE } from '@/components/climate/shareRecordCard';

export default function RecordHomeMobileVoice({ copy }) {
  return (
    <section aria-labelledby="record-home-title" className="record-home-voice relative z-10 text-record-bone">
      <div className="record-home-voice-copy">
        <div className="record-home-title-block">
          <h1 id="record-home-title" className="record-home-title record-opening-title">
            {copy.title_a}{' '}<span className="text-cartoon-sun">{copy.title_b}</span>{' '}{copy.title_c}
          </h1>
          <p>{copy.sub}</p>
        </div>
        <Link to="/XEqualsX" className="record-home-principle">
          The principle behind it is <span translate="no">x = x</span> →
        </Link>
        <aside className="record-home-quotation">
          <span className="record-header-type flex items-center gap-2.5 text-xs text-record-bone">
            A voice on the record
            <PeaceBell size={22} color="rgb(var(--cartoon-sun))" href="https://webtv.un.org/en/asset/k13/k13z7vjtvs" />
          </span>
          <blockquote className="text-cartoon-sun">
            “Every single day, we hold the power to shape the world around us.”
          </blockquote>
          <p className="record-header-type text-xs leading-relaxed text-record-bone">
            Dr. Jane Goodall ·{' '}
            <a href="https://janegoodall.org/" target="_blank" rel="noopener noreferrer" className="underline decoration-dotted underline-offset-4">
              the Jane Goodall Institute
            </a>
          </p>
        </aside>
        <div className="record-home-pass">
          <span className="record-header-type text-xs text-record-bone">{copy.service}</span>
          <ShareCardButton entry={{ id: 'record-of-the-time', title: RECORD_SHARE_TITLE }} build={buildRecordShareCard}
            link={RECORD_LINK} description={RECORD_SHARE_LINE} label="Share the record" instant includeMessage inline
            windowTitle="Share the record" alt="The record’s painting: the living Earth beneath a star-filled sky" />
        </div>
      </div>
    </section>
  );
}