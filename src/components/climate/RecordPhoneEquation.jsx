import React from 'react';
import { Link } from 'react-router-dom';
import CoverPhotoPlates from '@/components/climate/CoverPhotoPlates';
import ClimateImpactBar from '@/components/climate/ClimateImpactBar';
import ShareCardButton from '@/components/climate/ShareCardButton';
import { buildRecordShareCard } from '@/components/climate/shareCardImage';
import { RECORD_LINK, RECORD_SHARE_TITLE, RECORD_SHARE_LINE } from '@/components/climate/shareRecordCard';
import { RoomMarkSolution, RoomMarkCrisis, RoomMarkAction } from '@/components/climate/RoomMarks';
import { RECORD_COVER_MOBILE } from '@/components/climate/categoryImages';
import '@/components/climate/record-phone-equation.css';

// ── THE PHONE'S ENTRANCE: THE MARK IS THE PAGE ────────────────────────────────
// Brian, 12 December: "not seen before and visual impact… most advanced coolasfuck…
// needs to easy to use… for right readings as well… remember our painting."
//
// Everything the phone used to stack — the voice, the four doors, one entry, the
// photographs, the tally, the reach — was six bands of paper between a reader and the
// record, and none of them was the record's own argument. So the entrance is not a
// stack any more. It is the mark itself, drawn at the size of the glass:
//
//   1. the painting, whole and undimmed, first — because it is the only image on this
//      record that nobody else has, and a reader should meet the world before a menu
//   2. x = x, printed across the seam between the plate and the page, cropped by the
//      glass the way an overprint is cropped by the edge of the sheet
//   3. the sentence that names the record, straight under the mark
//   4. the three rooms, as three wide strokes under the mark rather than a row of cards
//   5. one real entry, whole, with its source and its signature, on a heavy stroke
//
// Nothing was taken off the record to do it. The voice and the share, the photographs
// with their credits, the tally and the reach are all still here, behind three folds a
// thumb can open — so the first screen says what this is, and a reader who wants the
// proof is one tap from it instead of two screens down.
//
// Every control is a plain tap on a large target. Nothing to drag, nothing to learn.
const ROOMS = [
  { key: 'climate_crisis', label: 'Crises', line: 'What is at risk', Mark: RoomMarkCrisis },
  { key: 'solution', label: 'Solutions', line: 'What works', Mark: RoomMarkSolution },
  { key: 'actions', label: 'Actions', line: 'What you can join', Mark: RoomMarkAction },
];

const KIND_WORD = { solution: 'Solution', climate_crisis: 'Crisis' };

const STANDING = {
  single_source: 'One origin says so',
  corroborated: 'Two independent origins agree',
  official_record: 'The body itself put this on the record',
};

export default function RecordPhoneEquation({ copy, counts = {}, selected, onSelectRoom, items = [], actions = [], score }) {
  // The same rule the band above uses: an entry with no link to its origin proves
  // nothing, so the one held up here is the first that can actually be checked.
  const entry = items.find((e) => e?.source_url && e?.status === 'published');
  const held = items.length + actions.length;

  return (
    <section className="record-eq lg:hidden" aria-labelledby="record-eq-title">
      <figure className="record-eq-plane">
        <img
          src={RECORD_COVER_MOBILE}
          alt="The record's painting: the living Earth beneath a star-filled sky."
        />
      </figure>

      <p aria-hidden="true" className="record-eq-mark">x&nbsp;=&nbsp;x</p>

      <div className="record-eq-head">
        <span className="record-eq-label">{copy.service}</span>
        <h1 id="record-eq-title" className="record-eq-title">
          {copy.title_a} <em>{copy.title_b}</em>{copy.title_c ? ` ${copy.title_c}` : ''}
        </h1>
        <p className="record-eq-sub">{copy.sub}</p>
      </div>

      <nav className="record-eq-rooms" aria-label="The record's three rooms">
        {ROOMS.map(({ key, label, line, Mark }) => (
          <button
            key={key}
            type="button"
            onClick={() => onSelectRoom(key)}
            aria-pressed={selected === key}
            aria-controls="record-entries"
            aria-label={`${label}: ${line}`}
            className="record-eq-room"
          >
            {/* At 34px a hand-drawn mark reads as a glyph sitting beside a word — a bullet
                with pretensions. At 46 it is the size of the room's name and the eye lands on
                it first, which is the order the record actually means: the mark, then what it
                is called. Brian, 13 December: "not our coolasfuck marks symbols bro". */}
            <span aria-hidden="true" className="record-eq-room-mark"><Mark size={46} /></span>
            <span className="record-eq-room-label">{label}</span>
            <span className="record-eq-room-line">{line}</span>
            <span className="record-eq-room-count">{counts[key] ?? 0}</span>
          </button>
        ))}
      </nav>

      {entry && (
        <>
          <div aria-hidden="true" className="record-eq-stroke" />
          <article className="record-eq-entry">
            <span className="record-eq-kind">
              {KIND_WORD[entry.entry_type] || 'Entry'} · one entry, whole
            </span>
            <h2>{entry.title}</h2>
            <p className="record-eq-source">
              {entry.source_name || 'named on the entry'}
              <a href={entry.source_url} target="_blank" rel="noopener noreferrer"> source ↗</a>
            </p>
            <p className="record-eq-facts">
              {STANDING[entry.verification] || STANDING.single_source}
              {' · '}
              {entry.editor ? `signed ${entry.editor}` : 'unsigned — and the record says so'}
            </p>
            <Link to={`/ClimateDetail/${entry.entry_type}/${entry.id}`} className="record-eq-open">
              Open this entry →
            </Link>
          </article>
        </>
      )}

      <details className="record-eq-fold">
        <summary>A voice on the record · Dr. Jane Goodall</summary>
        <div className="record-eq-fold-body">
          <blockquote>“Every single day, we hold the power to shape the world around us.”</blockquote>
          <p className="record-eq-note">
            Dr. Jane Goodall ·{' '}
            <a href="https://janegoodall.org/" target="_blank" rel="noopener noreferrer">the Jane Goodall Institute</a>
          </p>
          <div className="record-eq-share">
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
              alt="The record's painting: the living Earth beneath a star-filled sky"
            />
          </div>
        </div>
      </details>

      <details className="record-eq-fold">
        <summary>The photographs · with their credits</summary>
        <div className="record-eq-fold-body">
          <CoverPhotoPlates />
        </div>
      </details>

      <details className="record-eq-fold">
        <summary>What the record holds · {held}</summary>
        <div className="record-eq-fold-body">
          <p className="record-eq-tally">
            <strong>{held}</strong> {copy.entries_now}
          </p>
          {score?.total > 0 && (
            <Link to="/ClimateForReview" className="record-eq-open-line">
              Still open: {score.total} of the entries here — {score.single} known from one origin only,{' '}
              {score.unsigned} with no name →
            </Link>
          )}
          <ClimateImpactBar />
        </div>
      </details>

      <Link to="/ClimateGuide" className="record-eq-explore">
        Every door on the record →
      </Link>
    </section>
  );
}