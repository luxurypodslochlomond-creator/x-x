import React, { useRef, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { INTEL, OPENERS, SAY_CLOSE, holdLine, readIt } from '@/components/roadrunner/roadrunnerIntel';
import { savePod, shrinkPhoto } from '@/components/roadrunner/podStore';
import { flushCases, isSent, keepCase } from '@/components/roadrunner/caseOutbox';
import { CameraMark, GateMark, LockMark, PercentMark } from '@/components/roadrunner/RoadrunnerMarks';
import '@/components/roadrunner/say-conversation.css';

// ── HAVE YOUR SAY, AS A CONVERSATION RATHER THAN A FORM ───────────────────────
// Brian, 20 December: "make conversation within have your say so can sort out any issue in the
// slot, and maybe even prevent."
//
// A form asks a man to describe his problem and then waits. This answers him. He says what has
// gone wrong in the words he would use at the barrier, and the book comes straight back with the
// four things that matter: what it touches, what to do now, what to keep, and whether the money
// should be held. Then, if he wants, the pictures go with it and the whole case goes in.
//
// It is local and it is instant. The reading happens on the handset from a table in
// roadrunnerIntel.js — no request, no signal, nothing typed here leaves the phone until he
// presses send, and the photographs never leave it at all.
const newCase = () => `case-${Date.now().toString(36)}`;

export default function SayConversation() {
  const { t } = useRoadrunnerLanguage();
  const [text, setText] = useState('');
  const [answer, setAnswer] = useState(null);
  const [kept, setKept] = useState(0);
  const [id] = useState(newCase);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const shots = useRef(null);

  const ask = (value) => {
    const words = String(value ?? text).trim();
    if (!words) return;
    setText(words);
    setAnswer(readIt(words));
    setSent(false);
    setError('');
  };

  const openWith = (key) => {
    const entry = INTEL.find((item) => item.key === key);
    if (!entry) return;
    setText('');
    setAnswer(readIt(entry.words.join(' ')));
    setSent(false);
    setError('');
  };

  // The pictures are shrunk and kept in the phone's own store, under this case, next to the
  // book they belong to. Nothing is uploaded: (stored privately — on this device).
  const addShots = async (event) => {
    const files = Array.from(event.target.files || []);
    let count = kept;
    for (const file of files) {
      const blob = await shrinkPhoto(file);
      count += 1;
      await savePod(`${id}-${count}`, blob, { name: file.name, added_on: new Date().toISOString() });
    }
    setKept(count);
    if (shots.current) shots.current.value = '';
  };

  // ── THE CASE GOES IN THE OUTBOX BEFORE IT IS OFFERED UP ────────────────────
  // A conversation at a barrier is the likeliest place on the whole product to lose a case:
  // one bar of signal, a gate opening, a phone going in a pocket. So the case is written to
  // the phone first, and only marked sent when a record id comes back. If it cannot go, it is
  // still here, and it goes by itself next time the page opens.
  const sendIt = async () => {
    if (!answer || !text.trim()) return;
    setSending(true);
    setError('');
    const intel = [
      `what it touches: ${answer.title} (${answer.scope})`,
      `at the slot: ${answer.now}`,
      `keep: ${answer.keep.join('; ')}`,
      holdLine(answer),
    ].join('\n');
    const record = keepCase({ problem: text.trim(), intel, evidence_count: kept });
    try {
      await flushCases();
    } catch {
      /* the case is still in the outbox; the line below says so */
    }
    setSending(false);
    if (isSent(record.id)) {
      setSent(true);
      return;
    }
    setError(t('It is kept on this phone — nothing has been lost. It will go by itself the moment there is a signal.'));
  };

  return (
    <section className="rrf-say" aria-label={t('say what has gone wrong')}>
      <div className="rrf-say-turn rrf-say-book">
        <span className="rrf-say-who">{t('the book')}</span>
        <p>{t('Right. What has gone wrong? Say it how you would say it at the barrier — the book answers straight away, and nothing you type leaves this phone until you send it.')}</p>
      </div>

      <div className="rrf-say-openers">
        {OPENERS.map((key) => {
          const entry = INTEL.find((item) => item.key === key);
          if (!entry) return null;
          return (
            <button key={key} type="button" className="rrf-say-opener" onClick={() => openWith(key)}>
              {t(entry.ask)}
            </button>
          );
        })}
      </div>

      <label className="rrf-say-field">
        <span>{t('or put it in your own words')}</span>
        <textarea
          rows={4}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder={t('held at the gate in Calais, paperwork says one thing and the seal says another')}
        />
      </label>
      <button type="button" className="rrf-say-tell" onClick={() => ask()} disabled={!text.trim()}>
        {t('tell the book')}
      </button>

      {answer ? (
        <div className="rrf-say-answer" role="status">
          <span className="rrf-say-scope">{t(answer.scope)}</span>
          <h3 className="rrf-say-title">{t(answer.title)}</h3>

          <div className="rrf-say-turn rrf-say-book rrf-say-inside">
            <span className="rrf-say-who"><GateMark size={17} tone="currentColor" />{t('at the slot')}</span>
            <p>{t(answer.now)}</p>
          </div>

          <div className="rrf-say-keep">
            <span className="rrf-say-who"><CameraMark size={17} tone="currentColor" />{t('keep, before anything moves')}</span>
            <ul>
              {answer.keep.map((line) => (
                <li key={line}>{t(line)}</li>
              ))}
            </ul>
          </div>

          <p className={answer.hold ? 'rrf-say-money is-hold' : 'rrf-say-money'}>
            <span className="rrf-say-moneyline">
              {answer.hold ? <LockMark size={18} tone="currentColor" /> : <PercentMark size={18} tone="currentColor" />}
              {answer.hold ? t('the money: hold it') : t('the money: it can go out')}
            </span>
            <em>{t(answer.holdWhy)}</em>
          </p>

          <div className="rrf-say-tools">
            <button type="button" className="rrf-say-photo" onClick={() => shots.current?.click()}>
              {kept ? t('{n} kept with it — add more', { n: kept }) : t('keep the pictures and the papers with it')}
            </button>
            {/* Pictures and papers both: a photograph of a signature, and the PDF of a
                weighbridge ticket are the same thing to a case — evidence. A PDF is stored
                whole and never shrunk, because a shrunk document is a document that can be
                argued with. Both stay in the phone's own store, in the case they belong to. */}
            <input
              ref={shots}
              type="file"
              accept="image/*,application/pdf"
              capture="environment"
              multiple
              hidden
              onChange={addShots}
            />
            <button type="button" className="rrf-say-send" onClick={sendIt} disabled={sending || sent}>
              {sent ? t('in — thank you') : sending ? t('sending it…') : t('send the case in')}
            </button>
          </div>

          {sent ? (
            <p className="rrf-say-kept">
              {kept
                ? t('The case is in, and the {n} pictures stay on this phone where you took them.', { n: kept })
                : t('The case is in. Photographs stay on the phone that took them, always.')}
            </p>
          ) : null}
          {error ? <p className="rrf-say-error" role="alert">{error}</p> : null}
        </div>
      ) : null}

      <p className="rrf-say-close">{t(SAY_CLOSE)}</p>
    </section>
  );
}