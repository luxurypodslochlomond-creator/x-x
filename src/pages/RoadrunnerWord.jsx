import React, { useState } from 'react';
import WordForm from '@/components/roadrunner/WordForm';
import SayConversation from '@/components/roadrunner/SayConversation';
import RoadrunnerPageHead from '@/components/roadrunner/RoadrunnerPageHead';
import { MicMark } from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function RoadrunnerWord() {
  const { t } = useRoadrunnerLanguage();
  const [sent, setSent] = useState(false);
  return (
    <main className="rrf-word">
      <RoadrunnerPageHead
        tone="paper"
        Mark={MicMark}
        title="your say"
        standfirst="A driver, an owner, a body in the traffic office — anyone in it who can speak. The people who build this sort of thing have never sat in a cab at four in the morning, so this is the asking: what does the job actually cost you?"
      />
      <p className="rrf-word-said">
        {t('No account, no sign-in, no name if you would rather not. Nothing written here is published — it comes to the two of us, it gets read, and if you leave an address we answer you.')}
      </p>
      {/* ── THE CONVERSATION COMES FIRST ──────────────────────────────────────────
          Brian, 20 December: "make conversation within have your say so can sort out any issue
          in the slot". A driver at a barrier does not want a seven-field form; he wants the
          answer. So the conversation is the front door, and the page in full stays underneath
          it for a man with a morning and a grievance. */}
      <SayConversation />
      <h2 className="rrf-word-ask">{t('or write the page in full')}</h2>
      {sent ? (
        <div className="rrf-word-kept" role="status">
          <h2>{t('That is in. Thank you.')}</h2>
          <p>{t('It is read, not counted. If you left an address you will hear back from a person, not a machine.')}</p>
          <button type="button" className="rrf-word-again" onClick={() => setSent(false)}>{t('Write another')}</button>
        </div>
      ) : (
        <WordForm onSent={() => setSent(true)} />
      )}
    </main>
  );
}