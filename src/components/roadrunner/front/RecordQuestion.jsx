import React from 'react';
import { MicMark } from '@/components/roadrunner/RoadrunnerMarks';
import RecordAnswer from '@/components/roadrunner/front/RecordAnswer';

// ── THE ASK BLOCK WAS A PARAGRAPH WEARING A FORM ──────────────────────────────
// Brian, 31 December: "the speak stuff is really bad haha".
//
// Three faults, all visible in one screenshot. The field was a bare ruled line, so its
// placeholder read as a line of prose on the page rather than as something you type in —
// a man could not see where to put his question. The Speak button was a primary control
// with no box around it, and when the phone refused the microphone it stayed there,
// inviting the same failure twice. And the ask button, disabled until something is typed,
// went a washed-out grey that reads as broken rather than as waiting.
//
// So the field is a field: a ruled box with a mic inside it where a thumb expects one, and
// one full-width button underneath that is obviously the thing to press. The mic is only
// drawn when the browser can actually listen — AskTheYard takes it away the moment the
// phone refuses, so nobody is offered a control that cannot work.
export default function RecordQuestion({ t, question, setQuestion, ask, listen, busy, listening, error, answer, lines, said, suggestions, canListen = true }) {
  return (
    <section className="rr-record-question" aria-labelledby="rr-record-question-label">
      <form onSubmit={(event) => { event.preventDefault(); ask(); }}>
        <label id="rr-record-question-label" htmlFor="rr-record-question-input">{t('Ask your book')}</label>

        <div className="rr-record-question-field">
          <input
            id="rr-record-question-input"
            type="text"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder={t('who owes me money this week?')}
            autoComplete="off"
            enterKeyHint="send"
          />
          {canListen ? (
            <button
              className="rr-record-speak"
              type="button"
              onClick={listen}
              disabled={busy || listening}
              aria-pressed={listening}
              aria-label={t(listening ? 'Listening…' : 'Speak')}
              title={t(listening ? 'Listening…' : 'Speak')}
            >
              <MicMark size={18} tone="currentColor" />
            </button>
          ) : null}
        </div>

        <button className="rr-record-ask" type="submit" disabled={busy || !question.trim()}>
          {t(busy ? 'Reading…' : 'Ask the book')}<span aria-hidden="true">↗</span>
        </button>

        <p className="rr-record-note">
          {t('Answered on this phone where it can be. Anything else goes to a model with a summary of your book — customer names and all.')}
        </p>
      </form>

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