import React from 'react';
import { Link } from 'react-router-dom';

export default function RecordAnswer({ t, said, answer, lines }) {
  if (!answer) return null;
  return (
    <div className="rr-record-answer" aria-live="polite">
      <p className="rr-record-question-asked">{said}</p>
      <p className="rr-record-answer-text">{answer}</p>
      {lines.length > 0 && <ol>{lines.map((line, index) => <li key={`${index}-${line}`}>{line}</li>)}</ol>}
      <p className="rr-record-note">{t('AI can be wrong. Check your records. Nothing has been changed.')}</p>
      <div className="rr-record-source-doors">
        <Link to="/roadrunner/jobs">{t('jobs')} ↗</Link>
        <Link to="/roadrunner/book">{t('invoices')} ↗</Link>
        <Link to="/roadrunner/trucks">{t('wagons')} ↗</Link>
      </div>
    </div>
  );
}