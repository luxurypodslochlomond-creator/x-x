import React, { useEffect, useState } from 'react';
import WordForm from '@/components/roadrunner/WordForm';
import SayConversation from '@/components/roadrunner/SayConversation';
import RoadrunnerPageHead from '@/components/roadrunner/RoadrunnerPageHead';
import { MicMark } from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { flushCases, waitingCases } from '@/components/roadrunner/caseOutbox';

export default function RoadrunnerWord() {
  const { t } = useRoadrunnerLanguage();
  const [sent, setSent] = useState(false);
  const [waiting, setWaiting] = useState(0);
  // Whether he has asked for the long page. Off by default: a form nobody asked for is the
  // first thing a driver closes.
  const [write, setWrite] = useState(false);

  // ── ANYTHING STILL WAITING GOES THE MOMENT THE PAGE OPENS ──────────────────
  // A case handed in at a barrier with no signal sits in the outbox until something tries
  // again. This is that try, and it is silent: a man who has already written his page does
  // not need to be told about a background send. What he is told is when one is still here,
  // because that is the only state in which he might otherwise think it was lost.
  useEffect(() => {
    flushCases()
      .then((result) => setWaiting(result.waiting))
      .catch(() => setWaiting(waitingCases().length));
  }, []);

  return (
    <main className="rrf-word">
      {/* ── FIFTY WORDS BEFORE ANYTHING HAPPENS ─────────────────────────────────────
          Brian, 31 December: "why feel like lots on page and buttons etc all off". He was
          standing on this page, and the cause was arithmetic again: a standfirst about drivers,
          owners and traffic offices, then a second paragraph explaining the account, the name,
          the publishing and the reply — fifty words of preamble, in the same flat voice as
          everything else, before he could do a single thing.

          The promise itself is worth keeping, so it is kept, in the shortest form that is still
          exactly true. The question stays because it is the only line here doing any work. */}
      <RoadrunnerPageHead
        tone="paper"
        Mark={MicMark}
        title="your say"
        standfirst="What does the job actually cost you?"
      />
      <p className="rrf-word-said">
        {t('No account. Nothing here is published. Leave an address and a person answers.')}
      </p>
      {waiting > 0 ? (
        <p className="rrf-word-said" role="status">
          {waiting} {t('kept on this phone, waiting for a signal — nothing has been lost')}
        </p>
      ) : null}
      {/* ── THE CONVERSATION COMES FIRST ──────────────────────────────────────────
          Brian, 20 December: "make conversation within have your say so can sort out any issue
          in the slot". A driver at a barrier does not want a seven-field form; he wants the
          answer. So the conversation is the front door, and the page in full stays underneath
          it for a man with a morning and a grievance. */}
      <SayConversation />
      {/* ── THE PAGE IN FULL IS BEHIND ONE TAP, NOT UNDER HIS NOSE ────────────────
          Brian, 31 December: "why lots of form with lots of input... drivers don't like
          technology that's old". He was looking at seven labelled boxes sitting under the
          conversation, which turns a page that answers a man into a page that interviews him.
          The conversation above is the way in for anybody in a hurry; the full page is for the
          man with a morning and a grievance, so it waits behind a word rather than greeting
          everyone. Nothing about the page itself has changed. */}
      {sent ? (
        <div className="rrf-word-kept" role="status">
          <h2>{t('That is in. Thank you.')}</h2>
          <p>{t('It is read, not counted. If you left an address you will hear back from a person, not a machine.')}</p>
          <button type="button" className="rrf-word-again" onClick={() => setSent(false)}>{t('Write another')}</button>
        </div>
      ) : write ? (
        <>
          <h2 className="rrf-word-ask">{t('the page in full')}</h2>
          <WordForm onSent={() => setSent(true)} />
        </>
      ) : (
        <button type="button" className="rrf-word-again" onClick={() => setWrite(true)}>
          {t('or write the page out in full')}
        </button>
      )}
    </main>
  );
}