import React from 'react';
import { MicMark } from '@/components/roadrunner/RoadrunnerMarks';
import RecordAnswer from '@/components/roadrunner/front/RecordAnswer';

export default function RecordQuestion({ t, question, setQuestion, ask, listen, busy, listening, error, answer, lines, said, suggestions }) {
  return (
    <section className="rr-record-question" aria-labelledby="rr-record-question-label">
      <form onSubmit={(event) => { event.preventDefault(); ask(); }}>
        <label id="rr-record-question-label" htmlFor="rr-record-question-input">{t('Ask your book.')}</label>
        <input id="rr-record-question-input" type="text" value={question} onChange={(event) => setQuestion(event.target.value)} placeholder={t('who owes me money this week?')} />
        <div className="rr-record-question-actions">
          <button className="rr-record-speak" type="button" onClick={listen} disabled={busy || listening} aria-pressed={listening}>
            <MicMark size={19} tone="currentColor" />{t(listening ? 'Listening…' : 'Speak')}
          </button>
          <button className="rr-record-ask" type="submit" disabled={busy || !question.trim()}>{t(busy ? 'Reading…' : 'ask')}<span aria-hidden="true">↗</span></button>
        </div>
      </form>
      <p className="rr-record-note">{t('Asking sends your question and a book excerpt to AI.')}</p>
      <details className="rr-record-question-examples">
        <summary>{t('Example questions')}<span className="rr-record-unfold" aria-hidden="true" /></summary>
        {suggestions.map((line) => <button key={line} type="button" disabled={busy} onClick={() => ask(t(line))}>{t(line)} ↗</button>)}
      </details>
      {busy && <p className="rr-record-status" role="status">{t('Reading the book…')}</p>}
      {listening && <p className="rr-record-status" role="status">{t('listening — say it')}</p>}
      {error && <p className="rr-record-status rr-record-error" role="alert">{t(error)}</p>}
      <RecordAnswer t={t} said={said} answer={answer} lines={lines} />
    </section>
  );
}